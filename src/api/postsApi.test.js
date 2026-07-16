import { getAllPosts, getPostById, createPost } from './postsApi';

describe('Posts API', () => {

  describe('GET /posts', () => {
    it('should return 200 status', async () => {
      const response = await getAllPosts();
      expect(response.status).toBe(200);
    });

    it('should return an array of posts', async () => {
      const response = await getAllPosts();
      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data.length).toBeGreaterThan(0);
    });

    it('should return posts with correct shape', async () => {
      const response = await getAllPosts();
      const post = response.data[0];
      expect(post).toHaveProperty('id');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('body');
      expect(post).toHaveProperty('userId');
      expect(typeof post.id).toBe('number');
      expect(typeof post.title).toBe('string');
    });
  });

  describe('GET /posts/:id', () => {
    it('should return a single post matching the id', async () => {
      const response = await getPostById(1);
      expect(response.status).toBe(200);
      expect(response.data.id).toBe(1);
    });
  });

  describe('POST /posts', () => {
    it('should create a post and return 201', async () => {
      const newPost = { title: 'foo', body: 'bar', userId: 1 };
      const response = await createPost(newPost);
      expect(response.status).toBe(201);
      expect(response.data.title).toBe('foo');
    });
  });

  // Negative test
  describe('Negative test — invalid post id', () => {
    it('should return 404 for a non-existent post id', async () => {
      try {
        await getPostById(99999);
        // if it doesn't throw, force a failure
        throw new Error('Expected request to fail with 404');
      } catch (error) {
        expect(error.response.status).toBe(404);
      }
    });
  });

});