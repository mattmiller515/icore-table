// Seed data for generating realistic claims
const firstNames = [
  "James",
  "Mary",
  "Robert",
  "Patricia",
  "John",
  "Jennifer",
  "Michael",
  "Linda",
  "David",
  "Elizabeth",
  "William",
  "Barbara",
  "Richard",
  "Susan",
  "Joseph",
  "Jessica",
  "Thomas",
  "Sarah",
  "Christopher",
  "Karen",
  "Charles",
  "Lisa",
  "Daniel",
  "Nancy",
  "Matthew",
  "Betty",
  "Anthony",
  "Margaret",
  "Mark",
  "Sandra",
  "Donald",
  "Ashley",
  "Steven",
  "Kimberly",
  "Paul",
  "Emily",
  "Andrew",
  "Donna",
  "Joshua",
  "Michelle",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
  "Thompson",
  "White",
  "Harris",
  "Sanchez",
  "Clark",
  "Ramirez",
  "Lewis",
  "Robinson",
  "Walker",
  "Young",
  "Allen",
  "King",
  "Wright",
  "Scott",
  "Torres",
  "Nguyen",
  "Hill",
  "Flores",
];

const insuranceCarriers = [
  "Blue Cross Blue Shield",
  "Aetna",
  "UnitedHealthcare",
  "Cigna",
  "Humana",
  "Kaiser Permanente",
  "Anthem",
  "Centene",
  "Molina Healthcare",
  "WellCare",
  "MetLife",
  "Delta Dental",
  "Guardian Life",
  "Principal Financial",
  "Sun Life",
];

function seededRandom(seed: number): () => number {
  return function () {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
}

function randomFromArray<T>(array: T[], random: () => number): T {
  return array[Math.floor(random() * array.length)];
}

function randomInt(min: number, max: number, random: () => number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomDate(daysAgo: number, random: () => number): Date {
  const now = new Date();
  const pastDate = new Date(
    now.getTime() - randomInt(0, daysAgo, random) * 24 * 60 * 60 * 1000
  );
  return pastDate;
}

function generateClaim(index: number, random: () => number): Claim {
  const serviceDate = randomDate(365, random);
  const sentToInsuranceOriginalDate = new Date(
    serviceDate.getTime() + randomInt(1, 14, random) * 24 * 60 * 60 * 1000
  );
  const sentToInsuranceDate = new Date(
    sentToInsuranceOriginalDate.getTime() +
      randomInt(0, 30, random) * 24 * 60 * 60 * 1000
  );
  const lastUpdatedDate = new Date(
    sentToInsuranceDate.getTime() +
      randomInt(0, 60, random) * 24 * 60 * 60 * 1000
  );
  const synced = random() > 0.2;

  return {
    patient: {
      id: `${String(index + 1000).padStart(6, "0")}`,
      firstName: randomFromArray(firstNames, random),
      lastName: randomFromArray(lastNames, random),
    },
    serviceDate,
    insuranceCarrier: {
      name: randomFromArray(insuranceCarriers, random),
      type: random() > 0.5 ? "primary" : "secondary",
    },
    totalAmountCents: randomInt(2500, 150000, random),
    status: randomFromArray(
      ["REJECTED", "PENDING", "CALL", "RESUBMITTED"],
      random
    ),
    lastUpdatedDate,
    user: {
      firstName: randomFromArray(firstNames, random),
      lastName: randomFromArray(lastNames, random),
    },
    sentToInsuranceDate,
    sentToInsuranceOriginalDate,
    PMSSync: {
      synced,
      syncedDate: randomDate(30, random),
    },
    provider: {
      id: `${String(index + 1111).padStart(6, "0")}`,
      firstName: randomFromArray(firstNames, random),
      lastName: randomFromArray(lastNames, random),
    },
  };
}

export function generateClaimsData(
  count: number = 250,
  seed: number = 42
): Claim[] {
  const random = seededRandom(seed);
  return Array.from({ length: count }, (_, index) =>
    generateClaim(index, random)
  );
}

export const generateClaimsDataAsync = async (
  count: number = 250,
  seed: number = 42
): Promise<Claim[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateClaimsData(count, seed));
    }, 1000);
  });
};
