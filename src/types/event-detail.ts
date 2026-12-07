export type EventDetail<T extends object> = {
  /**
   * The id of the list the event happened in
   */
  listId?: string;

  /**
   * The path name of the list the event happened in, when the event was
   * published (null from an API older than the 2026-12-07 release)
   */
  listPathName?: string | null;

  /**
   * The id of the item the event happened to, for item events
   */
  itemId?: string;

  /**
   * The list or item, or null if it was too large to send in an event
   */
  model: T;
};
