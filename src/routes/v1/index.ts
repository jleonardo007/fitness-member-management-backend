import { Router } from 'express';
import { UserRoles } from '@appTypes';
import { validateDTO, authenticate, authorize } from '@middlewares';

import {
  CreateUserSchema,
  SigninSchema,
  AssignMembershipSchema,
  CancelMembershipSchema,
  PlaceCheckInSchema,
  GetMembersSchema,
  GetMemberByIdSchema,
  SearchMembersSchema,
  GetCheckInsSchema,
} from '@dtos';

import {
  createUser,
  signin,
  logout,
  assignMembership,
  cancelMembership,
  placeCheckIn,
  getMembers,
  getMemberById,
  searchMembers,
  getPlans,
  getMe,
  getCheckIns,
} from '@controllers';

const router = Router();

/**
 * @openapi
 * /plans:
 *   get:
 *     tags:
 *       - Plans
 *     summary: Get all plans
 *     description: Returns a list of all available membership plans
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: List of plans
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Plan'
 *             example:
 *               data:
 *                 - id: 123e4567-e89b-12d3-a456-426614174004
 *                   tier: basic
 *                   price: 29.99
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *                 - id: 123e4567-e89b-12d3-a456-426614174005
 *                   tier: premium
 *                   price: 59.99
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *                 - id: 123e4567-e89b-12d3-a456-426614174006
 *                   tier: vip
 *                   price: 99.99
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get('/plans', authenticate, getPlans);

/**
 * @openapi
 * /sign-in:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Sign in
 *     description: Authenticates a user and sets HttpOnly cookies with access and refresh tokens
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SigninDto'
 *           example:
 *             email: manager@fitness.com
 *             password: Manager1234!
 *     responses:
 *       200:
 *         description: Successfully authenticated
 *         headers:
 *           Set-Cookie:
 *             description: HttpOnly cookies with access and refresh tokens
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174000
 *                 email: manager@fitness.com
 *                 firstName: Manager
 *                 lastName: Fitness
 *                 role: manager
 *                 identificationType: dni
 *                 identificationNumber: "1000000001"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-01T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.post('/sign-in', validateDTO(SigninSchema), signin);

/**
 * @openapi
 * /me:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Get current user
 *     description: Returns the authenticated user based on the access token cookie
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Current authenticated user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174000
 *                 email: manager@fitness.com
 *                 firstName: Manager
 *                 lastName: Fitness
 *                 role: manager
 *                 identificationType: dni
 *                 identificationNumber: "1000000001"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-01T00:00:00.000Z"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get('/me', authenticate, getMe);

/**
 * @openapi
 * /logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Logout
 *     description: Revokes the current session and clears auth cookies
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Successfully logged out
 *         content:
 *           application/json:
 *             example:
 *               message: Logged out successfully
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.post('/logout', authenticate, logout);

/**
 * @openapi
 * /create-manager:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Create manager
 *     description: Creates a new user with manager role. Requires admin privileges.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserDto'
 *           example:
 *             email: newmanager@fitness.com
 *             password: Manager1234!
 *             firstName: John
 *             lastName: Doe
 *             role: manager
 *             identificationType: dni
 *             identificationNumber: "1000000002"
 *     responses:
 *       201:
 *         description: Manager created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174001
 *                 email: newmanager@fitness.com
 *                 firstName: John
 *                 lastName: Doe
 *                 role: manager
 *                 identificationType: dni
 *                 identificationNumber: "1000000002"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-01T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 */
router.post(
  '/create-manager',
  authenticate,
  authorize(UserRoles.ADMIN),
  validateDTO(CreateUserSchema),
  createUser
);

/**
 * @openapi
 * /create-member:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Create member
 *     description: Creates a new user with member role. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserDto'
 *           example:
 *             email: newmember@fitness.com
 *             password: Member1234!
 *             firstName: Jane
 *             lastName: Doe
 *             role: member
 *             identificationType: dni
 *             identificationNumber: "1000000003"
 *     responses:
 *       201:
 *         description: Member created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174002
 *                 email: newmember@fitness.com
 *                 firstName: Jane
 *                 lastName: Doe
 *                 role: member
 *                 identificationType: dni
 *                 identificationNumber: "1000000003"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-01T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 */
router.post(
  '/create-member',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(CreateUserSchema),
  createUser
);

/**
 * @openapi
 * /assign-membership:
 *   post:
 *     tags:
 *       - Membership
 *     summary: Assign membership
 *     description: Assigns a membership plan to a member. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AssignMembershipDto'
 *           example:
 *             memberId: 123e4567-e89b-12d3-a456-426614174002
 *             planId: 123e4567-e89b-12d3-a456-426614174004
 *             assignedById: 123e4567-e89b-12d3-a456-426614174000
 *             startDate: "2026-01-01T00:00:00.000Z"
 *             duration: monthly
 *     responses:
 *       201:
 *         description: Membership assigned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Membership'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174003
 *                 status: active
 *                 startDate: "2026-01-01T00:00:00.000Z"
 *                 renovateAt: "2026-02-01T00:00:00.000Z"
 *                 cancelDate: null
 *                 cancelReason: ""
 *                 memberId: 123e4567-e89b-12d3-a456-426614174002
 *                 planId: 123e4567-e89b-12d3-a456-426614174004
 *                 assignedById: 123e4567-e89b-12d3-a456-426614174000
 *                 canceledById: null
 *                 checkinCount: 0
 *                 duration: monthly
 *                 lastCheckin: null
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.post(
  '/assign-membership',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(AssignMembershipSchema),
  assignMembership
);

/**
 * @openapi
 * /check-in:
 *   post:
 *     tags:
 *       - CheckIn
 *     summary: Place check-in
 *     description: Records a check-in for a member. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PlaceCheckInDto'
 *           example:
 *             memberId: 123e4567-e89b-12d3-a456-426614174002
 *             membershipId: 123e4567-e89b-12d3-a456-426614174003
 *             lastCheckin: "2026-01-15T00:00:00.000Z"
 *     responses:
 *       200:
 *         description: Check-in recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/CheckIn'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174005
 *                 memberId: 123e4567-e89b-12d3-a456-426614174002
 *                 membershipId: 123e4567-e89b-12d3-a456-426614174003
 *                 lastCheckin: "2026-01-15T00:00:00.000Z"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-15T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.post(
  '/check-in',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(PlaceCheckInSchema),
  placeCheckIn
);

/**
 * @openapi
 * /cancel-membership:
 *   post:
 *     tags:
 *       - Membership
 *     summary: Cancel membership
 *     description: Cancels an active membership for a member. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CancelMembershipDto'
 *           example:
 *             memberId: 123e4567-e89b-12d3-a456-426614174002
 *             membershipId: 123e4567-e89b-12d3-a456-426614174003
 *             cancelBy: 123e4567-e89b-12d3-a456-426614174000
 *             cancelReason: Member requested cancellation of membership
 *     responses:
 *       200:
 *         description: Membership cancelled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Membership'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174003
 *                 status: canceled
 *                 startDate: "2026-01-01T00:00:00.000Z"
 *                 renovateAt: "2026-02-01T00:00:00.000Z"
 *                 cancelDate: "2026-01-15T00:00:00.000Z"
 *                 cancelReason: Member requested cancellation of membership
 *                 memberId: 123e4567-e89b-12d3-a456-426614174002
 *                 planId: 123e4567-e89b-12d3-a456-426614174004
 *                 assignedById: 123e4567-e89b-12d3-a456-426614174000
 *                 canceledById: 123e4567-e89b-12d3-a456-426614174000
 *                 checkinCount: 5
 *                 duration: monthly
 *                 lastCheckin: "2026-01-15T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.post(
  '/cancel-membership',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(CancelMembershipSchema),
  cancelMembership
);

/**
 * @openapi
 * /checkins:
 *   get:
 *     tags:
 *       - CheckIn
 *     summary: Get all check-ins
 *     description: Returns a paginated list of all check-ins. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Paginated list of check-ins
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CheckIn'
 *                 meta:
 *                   $ref: '#/components/schemas/PaginationMeta'
 *             example:
 *               data:
 *                 - id: 123e4567-e89b-12d3-a456-426614174005
 *                   memberId: 123e4567-e89b-12d3-a456-426614174002
 *                   membershipId: 123e4567-e89b-12d3-a456-426614174003
 *                   lastCheckin: "2026-01-15T00:00:00.000Z"
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *                   updatedAt: "2026-01-15T00:00:00.000Z"
 *               meta:
 *                 total: 1
 *                 page: 1
 *                 pageSize: 20
 *                 totalPages: 1
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get(
  '/checkins',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(GetCheckInsSchema),
  getCheckIns
);

/**
 * @openapi
 * /members:
 *   get:
 *     tags:
 *       - Members
 *     summary: Get all members
 *     description: Returns a paginated list of all members. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Paginated list of members
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 meta:
 *                   $ref: '#/components/schemas/PaginationMeta'
 *             example:
 *               data:
 *                 - id: 123e4567-e89b-12d3-a456-426614174002
 *                   email: member@fitness.com
 *                   firstName: Jane
 *                   lastName: Doe
 *                   role: member
 *                   identificationType: dni
 *                   identificationNumber: "1000000003"
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *                   updatedAt: "2026-01-01T00:00:00.000Z"
 *               meta:
 *                 total: 1
 *                 page: 1
 *                 pageSize: 20
 *                 totalPages: 1
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get(
  '/members',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(GetMembersSchema),
  getMembers
);

/**
 * @openapi
 * /members/search:
 *   get:
 *     tags:
 *       - Members
 *     summary: Search members
 *     description: Searches members by name or email. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: Search term (name or email)
 *         example: Jane
 *     responses:
 *       200:
 *         description: List of matching members
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *             example:
 *               data:
 *                 - id: 123e4567-e89b-12d3-a456-426614174002
 *                   email: member@fitness.com
 *                   firstName: Jane
 *                   lastName: Doe
 *                   role: member
 *                   identificationType: dni
 *                   identificationNumber: "1000000003"
 *                   createdAt: "2026-01-01T00:00:00.000Z"
 *                   updatedAt: "2026-01-01T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get(
  '/members/search',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(SearchMembersSchema),
  searchMembers
);

/**
 * @openapi
 * /members/{id}:
 *   get:
 *     tags:
 *       - Members
 *     summary: Get member by ID
 *     description: Returns a member with their memberships and check-ins. Requires manager privileges.
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Member UUID
 *         example: 123e4567-e89b-12d3-a456-426614174002
 *     responses:
 *       200:
 *         description: Member detail with memberships and check-ins
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/UserDetail'
 *             example:
 *               data:
 *                 id: 123e4567-e89b-12d3-a456-426614174002
 *                 email: member@fitness.com
 *                 firstName: Jane
 *                 lastName: Doe
 *                 role: member
 *                 identificationType: dni
 *                 identificationNumber: "1000000003"
 *                 createdAt: "2026-01-01T00:00:00.000Z"
 *                 updatedAt: "2026-01-01T00:00:00.000Z"
 *                 memberships:
 *                   - id: 123e4567-e89b-12d3-a456-426614174003
 *                     status: active
 *                     startDate: "2026-01-01T00:00:00.000Z"
 *                     renovateAt: "2026-02-01T00:00:00.000Z"
 *                     cancelDate: null
 *                     cancelReason: ""
 *                     memberId: 123e4567-e89b-12d3-a456-426614174002
 *                     planId: 123e4567-e89b-12d3-a456-426614174004
 *                     assignedById: 123e4567-e89b-12d3-a456-426614174000
 *                     canceledById: null
 *                     checkinCount: 5
 *                     duration: monthly
 *                     lastCheckin: "2026-01-15T00:00:00.000Z"
 *                 checkIns:
 *                   - id: 123e4567-e89b-12d3-a456-426614174005
 *                     memberId: 123e4567-e89b-12d3-a456-426614174002
 *                     membershipId: 123e4567-e89b-12d3-a456-426614174003
 *                     lastCheckin: "2026-01-15T00:00:00.000Z"
 *                     createdAt: "2026-01-01T00:00:00.000Z"
 *                     updatedAt: "2026-01-15T00:00:00.000Z"
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get(
  '/members/:id',
  authenticate,
  authorize(UserRoles.MANAGER),
  validateDTO(GetMemberByIdSchema),
  getMemberById
);

export default router;
