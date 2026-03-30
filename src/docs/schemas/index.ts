/**
 * @openapi
 * components:
 *   securitySchemes:
 *     cookieAuth:
 *       type: apiKey
 *       in: cookie
 *       name: accessToken
 *
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         email:
 *           type: string
 *           format: email
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         role:
 *           type: string
 *           enum: [admin, manager, member]
 *         identificationType:
 *           type: string
 *           enum: [dni, passport, taxId]
 *         identificationNumber:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     UserDetail:
 *       allOf:
 *         - $ref: '#/components/schemas/User'
 *         - type: object
 *           properties:
 *             memberships:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Membership'
 *             checkIns:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CheckIn'
 *
 *     Plan:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         tier:
 *           type: string
 *           enum: [basic, premium, vip]
 *         price:
 *           type: number
 *           format: float
 *         createdAt:
 *           type: string
 *           format: date-time
 *
 *     Membership:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         status:
 *           type: string
 *           enum: [active, canceled, expired]
 *         startDate:
 *           type: string
 *           format: date-time
 *         renovateAt:
 *           type: string
 *           format: date-time
 *         cancelDate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         cancelReason:
 *           type: string
 *         memberId:
 *           type: string
 *           format: uuid
 *         planId:
 *           type: string
 *           format: uuid
 *         assignedById:
 *           type: string
 *           format: uuid
 *           nullable: true
 *         canceledById:
 *           type: string
 *           format: uuid
 *           nullable: true
 *         checkinCount:
 *           type: integer
 *         duration:
 *           type: string
 *           enum: [monthly, quarterly, semi_annual, annual]
 *         lastCheckin:
 *           type: string
 *           format: date-time
 *           nullable: true
 *
 *     CheckIn:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         memberId:
 *           type: string
 *           format: uuid
 *         membershipId:
 *           type: string
 *           format: uuid
 *         lastCheckin:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     PaginationMeta:
 *       type: object
 *       properties:
 *         total:
 *           type: integer
 *         page:
 *           type: integer
 *         pageSize:
 *           type: integer
 *         totalPages:
 *           type: integer
 *
 *     SigninDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           minLength: 8
 *
 *     CreateUserDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - firstName
 *         - lastName
 *         - role
 *         - identificationType
 *         - identificationNumber
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           minLength: 8
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         role:
 *           type: string
 *           enum: [admin, manager, member]
 *         identificationType:
 *           type: string
 *           enum: [dni, passport, taxId]
 *         identificationNumber:
 *           type: string
 *
 *     AssignMembershipDto:
 *       type: object
 *       required:
 *         - memberId
 *         - planId
 *         - assignedById
 *         - startDate
 *         - duration
 *       properties:
 *         memberId:
 *           type: string
 *           format: uuid
 *         planId:
 *           type: string
 *           format: uuid
 *         assignedById:
 *           type: string
 *           format: uuid
 *         startDate:
 *           type: string
 *           format: date-time
 *         duration:
 *           type: string
 *           enum: [monthly, quarterly, semi_annual, annual]
 *
 *     CancelMembershipDto:
 *       type: object
 *       required:
 *         - memberId
 *         - membershipId
 *         - cancelBy
 *         - cancelReason
 *       properties:
 *         memberId:
 *           type: string
 *           format: uuid
 *         membershipId:
 *           type: string
 *           format: uuid
 *         cancelBy:
 *           type: string
 *           format: uuid
 *         cancelReason:
 *           type: string
 *           minLength: 10
 *
 *     PlaceCheckInDto:
 *       type: object
 *       required:
 *         - memberId
 *         - membershipId
 *         - lastCheckin
 *       properties:
 *         memberId:
 *           type: string
 *           format: uuid
 *         membershipId:
 *           type: string
 *           format: uuid
 *         lastCheckin:
 *           type: string
 *           format: date-time
 *
 *   responses:
 *     Unauthorized:
 *       description: Authentication required
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               code:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *                 example: 401
 *
 *     Forbidden:
 *       description: Insufficient privileges
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               code:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *                 example: 403
 *
 *     NotFound:
 *       description: Resource not found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               code:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *                 example: 404
 *
 *     ValidationError:
 *       description: Validation error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *                 example: 400
 *               errors:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     field:
 *                       type: string
 *                     message:
 *                       type: string
 *                     code:
 *                       type: string
 *
 *     Conflict:
 *       description: Resource already exists
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               code:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *                 example: 409
 */

export {};
