import { 
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  DocumentData,
  Query,
  QueryConstraint,
  QueryDocumentSnapshot,
  DocumentSnapshot,
  writeBatch,
  runTransaction
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// ... rest of the code remains the same ...

// ====================
// TYPES
// ====================

export interface QueryOptions {
  where?: Array<[string, any, any?]>;
  orderBy?: [string, 'asc' | 'desc'];
  limit?: number;
  startAfter?: QueryDocumentSnapshot<DocumentData>;
}

export interface PaginationResult<T> {
  items: T[];
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  hasMore: boolean;
}

// ====================
// CORE FIRESTORE SERVICE
// ====================

class FirestoreService {
  private static instance: FirestoreService;

  private constructor() {}

  static getInstance(): FirestoreService {
    if (!FirestoreService.instance) {
      FirestoreService.instance = new FirestoreService();
    }
    return FirestoreService.instance;
  }

  // ====================
  // CRUD OPERATIONS
  // ====================

  /**
   * Get a single document by ID
   */
  async getDoc<T>(collectionName: string, docId: string): Promise<T | null> {
    try {
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return this.convertTimestamps(docSnap.data()) as T;
      }
      return null;
    } catch (error) {
      console.error(`Error getting document ${collectionName}/${docId}:`, error);
      throw error;
    }
  }

  /**
   * Get all documents in a collection
   */
  async getAll<T>(collectionName: string, options?: QueryOptions): Promise<T[]> {
    try {
      const q = this.buildQuery(collectionName, options);
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => 
        this.convertTimestamps({ id: doc.id, ...doc.data() })
      ) as T[];
    } catch (error) {
      console.error(`Error getting all documents from ${collectionName}:`, error);
      throw error;
    }
  }

  /**
   * Get documents with pagination
   */
  async getPaginated<T>(
    collectionName: string, 
    pageSize: number = 20,
    options?: QueryOptions
  ): Promise<PaginationResult<T>> {
    try {
      const q = this.buildQuery(
        collectionName, 
        { ...options, limit: pageSize }
      );
      
      const querySnapshot = await getDocs(q);
      const items = querySnapshot.docs.map(doc => 
        this.convertTimestamps({ id: doc.id, ...doc.data() })
      ) as T[];
      
      const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1] || null;
      const hasMore = querySnapshot.docs.length === pageSize;
      
      return { items, lastDoc, hasMore };
    } catch (error) {
      console.error(`Error getting paginated documents from ${collectionName}:`, error);
      throw error;
    }
  }

  /**
   * Create a new document
   */
  async create<T extends Record<string, any>>(
    collectionName: string, 
    data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<T & { id: string }> {
    try {
      const collectionRef = collection(db, collectionName);
      const dataWithTimestamps = {
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      
      const docRef = await addDoc(collectionRef, dataWithTimestamps);
      
      return {
        id: docRef.id,
        ...this.convertTimestamps(dataWithTimestamps)
      } as T & { id: string };
    } catch (error) {
      console.error(`Error creating document in ${collectionName}:`, error);
      throw error;
    }
  }

  /**
   * Update an existing document
   */
  async update<T extends Record<string, any>>(
    collectionName: string, 
    docId: string, 
    data: Partial<T>
  ): Promise<void> {
    try {
      const docRef = doc(db, collectionName, docId);
      const updateData = {
        ...data,
        updatedAt: Timestamp.now()
      };
      
      await updateDoc(docRef, updateData);
    } catch (error) {
      console.error(`Error updating document ${collectionName}/${docId}:`, error);
      throw error;
    }
  }

  /**
   * Delete a document
   */
  async delete(collectionName: string, docId: string): Promise<void> {
    try {
      const docRef = doc(db, collectionName, docId);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting document ${collectionName}/${docId}:`, error);
      throw error;
    }
  }

  /**
   * Check if a document exists
   */
  async exists(collectionName: string, docId: string): Promise<boolean> {
    try {
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);
      return docSnap.exists();
    } catch (error) {
      console.error(`Error checking if document exists ${collectionName}/${docId}:`, error);
      throw error;
    }
  }

  // ====================
  // BATCH OPERATIONS
  // ====================

  /**
   * Create multiple documents in batch
   */
  async batchCreate<T extends Record<string, any>>(
    collectionName: string,
    items: Array<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Array<T & { id: string }>> {
    try {
      const batch = writeBatch(db);
      const collectionRef = collection(db, collectionName);
      const results: Array<T & { id: string }> = [];

      // Create documents and add to batch
      items.forEach(item => {
        const docRef = doc(collectionRef);
        const dataWithTimestamps = {
          ...item,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        };
        
        batch.set(docRef, dataWithTimestamps);
        results.push({
          id: docRef.id,
          ...this.convertTimestamps(dataWithTimestamps)
        } as T & { id: string });
      });

      await batch.commit();
      return results;
    } catch (error) {
      console.error(`Error batch creating documents in ${collectionName}:`, error);
      throw error;
    }
  }

  /**
   * Update multiple documents in batch
   */
  async batchUpdate(
    updates: Array<{ collectionName: string; docId: string; data: Record<string, any> }>
  ): Promise<void> {
    try {
      const batch = writeBatch(db);
      
      updates.forEach(({ collectionName, docId, data }) => {
        const docRef = doc(db, collectionName, docId);
        const updateData = {
          ...data,
          updatedAt: Timestamp.now()
        };
        batch.update(docRef, updateData);
      });

      await batch.commit();
    } catch (error) {
      console.error('Error batch updating documents:', error);
      throw error;
    }
  }

  // ====================
  // TRANSACTION OPERATIONS
  // ====================

  /**
   * Run a transaction
   */
  async runTransaction<T>(
    transactionFn: (transaction: any) => Promise<T>
  ): Promise<T> {
    try {
      return await runTransaction(db, transactionFn);
    } catch (error) {
      console.error('Error running transaction:', error);
      throw error;
    }
  }

  // ====================
  // HELPER METHODS
  // ====================

  /**
   * Build Firestore query from options
   */
  private buildQuery(collectionName: string, options?: QueryOptions): Query<DocumentData> {
    let q = collection(db, collectionName);
    const constraints: QueryConstraint[] = [];

    if (options?.where) {
      options.where.forEach(([field, op, value]) => {
        constraints.push(where(field, op, value));
      });
    }

    if (options?.orderBy) {
      const [field, direction] = options.orderBy;
      constraints.push(orderBy(field, direction));
    }

    if (options?.limit) {
      constraints.push(limit(options.limit));
    }

    if (options?.startAfter) {
      constraints.push(startAfter(options.startAfter));
    }

    return query(q, ...constraints);
  }

  /**
   * Convert Firestore Timestamps to Date objects
   */
  private convertTimestamps(data: any): any {
    if (!data || typeof data !== 'object') return data;

    if (data instanceof Timestamp) {
      return data.toDate();
    }

    if (Array.isArray(data)) {
      return data.map(item => this.convertTimestamps(item));
    }

    if (typeof data === 'object') {
      const result: any = {};
      for (const key in data) {
        if (key === 'id') {
          result[key] = data[key];
        } else if (data[key] instanceof Timestamp) {
          result[key] = data[key].toDate();
        } else if (typeof data[key] === 'object' && data[key] !== null) {
          result[key] = this.convertTimestamps(data[key]);
        } else {
          result[key] = data[key];
        }
      }
      return result;
    }

    return data;
  }

  /**
   * Convert Date objects to Firestore Timestamps
   */
  prepareDataForFirestore(data: any): any {
    if (!data || typeof data !== 'object') return data;

    if (data instanceof Date) {
      return Timestamp.fromDate(data);
    }

    if (Array.isArray(data)) {
      return data.map(item => this.prepareDataForFirestore(item));
    }

    if (typeof data === 'object') {
      const result: any = {};
      for (const key in data) {
        if (data[key] instanceof Date) {
          result[key] = Timestamp.fromDate(data[key]);
        } else if (typeof data[key] === 'object' && data[key] !== null) {
          result[key] = this.prepareDataForFirestore(data[key]);
        } else {
          result[key] = data[key];
        }
      }
      return result;
    }

    return data;
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const firestoreService = FirestoreService.getInstance();
export default firestoreService;