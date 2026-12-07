/**
 * An item, as it arrives in a realtime event
 *
 * The same shape as an item from the API, plus `identityId` and `listId`.
 *
 * Realtime clients authenticate with an API token and never with an identity,
 * so any value covered by a guard index in the item's list has already been
 * removed from `data` before the event was published. `size` is still the
 * size of the whole item
 */
export type Item = {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  /**
   * The item's data, or null if it was too large to send in an event (fetch
   * the item through the API instead)
   */
  data: any;
  description: string;
  tags: string[];
  version: string;
  readonly: boolean;
  activated: boolean;

  /**
   * The size of the item's data in bytes
   */
  size: number;

  /**
   * The identity that owns the item, or null if it isn't owned by one
   */
  identity: {
    id: string;
    displayName: string | null;
  } | null;

  /**
   * @deprecated Use `identity?.id`, which matches items from the API. Still
   * sent for clients written before items carried `identity`
   */
  identityId: string | null;

  /**
   * @deprecated Use the event's `detail.listId` (or `detail.listPathName`).
   * Still sent for clients written before events carried the list's path name
   */
  listId: string;
};
