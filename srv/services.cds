using {Products as dbProducts} from '../db/schema';

service CatalogService {
  entity Products as projection on dbProducts;
}
