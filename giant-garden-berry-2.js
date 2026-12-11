// Asset: giant_garden_berry | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi prize-winning giant garden berry diorama on a pebble-rimmed soil mound
// with phyllotaxis seeds, leafy calyx crown, coiled tendril, dew drops, and garden plaque.

export const meta = {
    id: 'giant_garden_berry',
    name: 'Giant Garden Berry',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'harvestable_prop', 'night_bioluminescence'],
    sceneTags: ['berry', 'strawberry', 'garden', 'giant', 'fruit', 'nature', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_strawberry', options: ['ruby_strawberry', 'royal_blueberry', 'golden_cloudberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasGardenExtras: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Prize Berry', values: { colorway: 'ruby_strawberry', accentColor: '', plumpness: 1.0, hasGardenExtras: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Blue Berry', values: { colorway: 'royal_blueberry', accentColor: '', plumpness: 0.85, hasGardenExtras: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Colossal Harvest', values: { colorway: 'ruby_strawberry', accentColor: '#FF9E2C', plumpness: 1.2, hasGardenExtras: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Nectar Berry', values: { colorway: 'royal_blueberry', accentColor: '#00E5FF', plumpness: 1.05, hasGardenExtras: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Cloudberry', values: { colorway: 'golden_cloudberry', accentColor: '#FF9E2C', plumpness: 1.15, hasGardenExtras: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['garden_watering_can', 'wooden_harvest_crate', 'stylized_mushroom_cluster', 'garden_picket_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_strawberry', 'royal_blueberry', 'golden_cloudberry'], 'ruby_strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.2, 1.0);
    const hasGardenExtras = options.hasGardenExtras !== undefined ? Boolean(options.hasGardenExtras) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, hasGardenExtras, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_strawberry: {
            berry: '#D8344B',
            seed: '#F4CE6A',
            leaf: '#3F9648',
            leafLight: '#5BB652',
            stem: '#4D7B3A',
            blossom: '#FFF8EC',
            soil: '#6A4A35',
            pebble: '#8A8F99',
            wood: '#9C6B3F',
            glow: '#FFBA42'
        },
        royal_blueberry: {
            berry: '#3A5BC7',
            seed: '#B9D6FF',
            leaf: '#2E7D54',
            leafLight: '#49A26D',
            stem: '#3E6846',
            blossom: '#F2F8FF',
            soil: '#5E4638',
            pebble: '#7B8596',
            wood: '#88603C',
            glow: '#00E5FF'
        },
        golden_cloudberry: {
            berry: '#E8922E',
            seed: '#FFF1B5',
            leaf: '#4E9A42',
            leafLight: '#72BA4F',
            stem: '#5C7B36',
            blossom: '#FFFDF2',
            soil: '#725138',
            pebble: '#948E82',
            wood: '#A67546',
            glow: '#FFD152'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_strawberry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        rMound: 1.02 * S,
        moundH: 0.24 * S,
        rBerry: 0.62 * plumpness * S,
        berryH: 1.38 * S,
        rBaby: 0.22 * plumpness * S,
        babyH: 0.44 * S,
        rSeed: 0.028 * S,
        rDew: 0.036 * S
    });

    const matSoil = makeMat('mat_garden_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matPebble = makeMat('mat_garden_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.86, metalness: 0.02 });
    const matMoss = makeMat('mat_garden_moss', 'primary_surface', { color: pal.leafLight, roughness: 0.80, metalness: 0.02, aoMode: 'warm' });
    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.46, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_berry_seed', 'secondary_trim', { color: pal.seed, roughness: 0.42, metalness: 0.08 });
    const matLeaf = makeMat('mat_berry_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.56, metalness: 0.03, aoMode: 'warm' });
    const matStem = makeMat('mat_berry_stem', 'wood_natural', { color: pal.stem, roughness: 0.68, metalness: 0.02, microKind: 'bark' });
    const matWood = makeMat('mat_garden_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matIron = makeMat('mat_garden_iron', 'metal_hardware', { color: '#454C56', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBlossom = makeMat('mat_garden_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.50, metalness: 0.02, aoMode: 'warm' });
    const matDew = makeMat('mat_berry_dew', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matNectar = makeMat('mat_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_garden_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6ECD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#C89B54';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);

        ctx2d.fillStyle = pal.berry;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.24, h * 0.52, 58, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.leaf;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.24, h * 0.34, 46, 18, 0, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#4B2F18';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRIZE', w * 0.42, h * 0.38, w * 0.48);
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.fillStyle = '#8F2936';
        ctx2d.fillText('BERRY', w * 0.42, h * 0.64, w * 0.48);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_strawberry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_seed) matByName.mat_berry_seed.color.set(p.seed);
        if (matByName.mat_berry_leaf) matByName.mat_berry_leaf.color.set(p.leaf);
        if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.leafLight);
        if (matByName.mat_berry_stem) matByName.mat_berry_stem.color.set(p.stem);
        if (matByName.mat_garden_blossom) matByName.mat_garden_blossom.color.set(p.blossom);
        if (matByName.mat_garden_soil) matByName.mat_garden_soil.color.set(p.soil);
        if (matByName.mat_garden_pebble) matByName.mat_garden_pebble.color.set(p.pebble);
        if (matByName.mat_garden_wood) matByName.mat_garden_wood.color.set(p.wood);
        if (matByName.mat_nectar_glow) {
            matByName.mat_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_nectar_glow, g, 0.20);
            setNightEmissive(matByName.mat_nectar_glow, g, 1.45);
        }
    });

    // 1. Garden soil mound plinth (watertight lathe)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.01, L.moundH * 0.28],
        [L.rMound * 0.95, L.moundH * 0.66],
        [L.rMound * 0.72, L.moundH * 0.94],
        [L.rMound * 0.35, L.moundH * 1.02],
        [0, L.moundH * 1.04]
    ];
    const moundMesh = markNamedPart(makeMesh('garden_soil_mound', makeLatheProfile(moundProfile, 24), matSoil));
    animGroup.add(moundMesh);

    // Pebble rim & moss cushions clamped strictly inside mound radius
    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.66, scaleZ: 1.05 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const rPlace = L.rMound * (0.76 + (i % 2) * 0.05);
        const peb = makeMesh(`garden_pebble_${i + 1}`, pebbleGeo, matPebble);
        const sc = 0.82 + rand() * 0.36;
        peb.scale.set(sc, sc * 0.92, sc);
        peb.position.set(Math.cos(ang) * rPlace, L.moundH * 0.62, Math.sin(ang) * rPlace);
        peb.rotation.set((rand() - 0.5) * 0.14, ang + rand() * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.58;
        const rPlace = L.rMound * 0.64;
        const moss = makeMesh(`garden_moss_${i + 1}`, mossGeo, matMoss);
        moss.position.set(Math.cos(ang) * rPlace, L.moundH * 0.84, Math.sin(ang) * rPlace);
        moss.rotation.y = ang;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // Broad sculpted garden leaves radiating from the berry base
    const leafPts = [
        [0, 0],
        [0.14 * S, 0.08 * S],
        [0.24 * S, 0.24 * S],
        [0.19 * S, 0.44 * S],
        [0.09 * S, 0.58 * S],
        [0, 0.66 * S],
        [-0.09 * S, 0.58 * S],
        [-0.19 * S, 0.44 * S],
        [-0.24 * S, 0.24 * S],
        [-0.14 * S, 0.08 * S]
    ];
    const groundLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.036 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.03 * S }));
    const leafAngles = [0.35, 1.62, 2.86, 4.10, 5.34];
    for (let i = 0; i < leafAngles.length; i++) {
        const ang = leafAngles[i];
        const lGroup = makeGroup(`garden_leaf_grp_${i + 1}`);
        lGroup.position.set(0, L.moundH * 0.90, 0);
        lGroup.rotation.y = ang;

        const petiole = makeMesh(`garden_leaf_petiole_${i + 1}`, makeTaperedTube([
            [0, -0.02 * S, 0.14 * S],
            [0, 0.05 * S, 0.34 * S],
            [0, 0.04 * S, 0.52 * S]
        ], [0.036 * S, 0.026 * S, 0.018 * S], 8, 8), matStem);
        lGroup.add(petiole);

        const blade = makeMesh(`garden_leaf_blade_${i + 1}`, groundLeafGeo, i % 2 === 0 ? matLeaf : matMoss);
        blade.position.set(0, 0.04 * S, 0.38 * S);
        blade.rotation.x = 0.22 + (rand() - 0.5) * 0.08;
        blade.rotation.z = (rand() - 0.5) * 0.10;
        lGroup.add(blade);
        animGroup.add(lGroup);
    }
    groundLeafGeo.dispose();

    // 2. Hero Giant Berry assembly (subtly tilted as a cohesive rigid cluster)
    const evalBerryR = (u) => {
        if (u <= 0 || u >= 1) return 0;
        const s = Math.sin(Math.PI * Math.pow(u, 0.78));
        return L.rBerry * (0.86 + 0.14 * Math.sin(Math.PI * u)) * Math.pow(Math.max(0, s), 0.72);
    };

    const berryGroup = makeGroup('giant_berry_cluster');
    berryGroup.position.set(0, L.moundH - 0.06 * S, 0);
    berryGroup.rotation.set(0.03, 0, -0.045);
    animGroup.add(berryGroup);

    const berryPairs = [];
    const latSteps = 22;
    for (let i = 0; i <= latSteps; i++) {
        const u = i / latSteps;
        berryPairs.push([evalBerryR(u), u * L.berryH]);
    }
    const berryBody = markNamedPart(makeMesh('giant_berry_body', makeLatheProfile(berryPairs, 28), matBerry));
    berryGroup.add(berryBody);

    // Phyllotaxis golden-angle seeds embedded cleanly into berry skin
    const seedPairs = [
        [0, 0],
        [L.rSeed * 0.85, L.rSeed * 0.45],
        [L.rSeed * 1.0, L.rSeed * 1.15],
        [L.rSeed * 0.55, L.rSeed * 1.90],
        [0, L.rSeed * 2.25]
    ];
    const seedGeo = makeLatheProfile(seedPairs, 8);
    const seedCount = 28;
    for (let i = 0; i < seedCount; i++) {
        const u = 0.18 + (i / (seedCount - 1)) * 0.66;
        const ang = i * 2.3999632;
        const rSurf = evalBerryR(u);
        const rNext = evalBerryR(Math.min(0.98, u + 0.03));
        const slopeTilt = Math.atan2(rNext - rSurf, 0.03 * L.berryH);

        const seed = makeMesh(`berry_seed_${i + 1}`, seedGeo, matSeed);
        seed.position.set(
            Math.cos(ang) * (rSurf - 0.008 * S),
            u * L.berryH,
            Math.sin(ang) * (rSurf - 0.008 * S)
        );
        seed.rotation.order = 'YXZ';
        seed.rotation.y = -ang + Math.PI * 0.5;
        seed.rotation.x = Math.PI * 0.5 + slopeTilt * 0.55;
        berryGroup.add(seed);
    }
    seedGeo.dispose();

    // Leafy calyx crown collar + 6 arching sepals hugging upper shoulder
    const calyxCollar = markNamedPart(makeMesh('berry_calyx_collar', makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.25 }), matLeaf));
    calyxCollar.position.set(0, L.berryH - 0.03 * S, 0);
    berryGroup.add(calyxCollar);

    const sepalCount = 6;
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const r1 = evalBerryR(0.92) + 0.018 * S;
        const r2 = evalBerryR(0.82) + 0.030 * S;
        const r3 = evalBerryR(0.74) + 0.125 * S;
        const sepalPts = [
            [ca * 0.05 * S, L.berryH - 0.02 * S, sa * 0.05 * S],
            [ca * r1, L.berryH * 0.94, sa * r1],
            [ca * r2, L.berryH * 0.85, sa * r2],
            [ca * r3, L.berryH * 0.82 + (i % 2) * 0.04 * S, sa * r3]
        ];
        const sepal = makeMesh(
            `berry_calyx_sepal_${i + 1}`,
            makeTaperedTube(sepalPts, [0.11 * S, 0.14 * S, 0.095 * S, 0.018 * S], 10, 8, { profile: 'ribbon', aspect: 0.26, normalHint: [0, 1, 0] }),
            i % 2 === 0 ? matLeaf : matMoss
        );
        berryGroup.add(sepal);
    }

    // Chunky curved stem & playful coiled tendril
    const stemPts = [
        [0, L.berryH - 0.09 * S, 0],
        [0.01 * S, L.berryH + 0.12 * S, 0.02 * S],
        [-0.06 * S, L.berryH + 0.30 * S, 0.05 * S],
        [-0.17 * S, L.berryH + 0.40 * S, 0.08 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('berry_stem', makeTaperedTube(stemPts, [0.095 * S, 0.068 * S, 0.056 * S, 0.066 * S], 12, 10), matStem));
    berryGroup.add(stemMesh);

    const tendrilPts = [];
    for (let k = 0; k <= 16; k++) {
        const t = k / 16;
        const spiralAng = t * Math.PI * 3.1;
        const rCoil = (0.04 + 0.065 * Math.sin(t * Math.PI * 0.85)) * S;
        tendrilPts.push([
            0.01 * S + t * 0.34 * S + Math.cos(spiralAng) * rCoil * 0.45,
            L.berryH + 0.14 * S + Math.sin(spiralAng) * rCoil + t * 0.14 * S,
            0.02 * S - t * 0.16 * S + Math.cos(spiralAng) * rCoil * 0.55
        ]);
    }
    const tendrilMesh = markNamedPart(makeMesh('berry_tendril', makeTaperedTube(tendrilPts, [0.022 * S, 0.016 * S, 0.010 * S], 18, 6), matStem));
    berryGroup.add(tendrilMesh);

    // Glossy water dew drops perched on berry shoulder
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.22, scaleZ: 0.78 });
    const dewCoords = [
        [0.72, 0.65],
        [0.60, 1.32],
        [0.68, 2.55],
        [0.54, 4.18],
        [0.76, 5.25]
    ];
    for (let i = 0; i < dewCoords.length; i++) {
        const [du, dang] = dewCoords[i];
        const rSurf = evalBerryR(du);
        const dew = makeMesh(`berry_dew_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(
            Math.cos(dang) * (rSurf + 0.002 * S),
            du * L.berryH,
            Math.sin(dang) * (rSurf + 0.002 * S)
        );
        dew.rotation.y = -dang + Math.PI * 0.5;
        berryGroup.add(dew);
    }
    dewGeo.dispose();

    // 3. Optional garden extras: asymmetric wooden prize sign, baby side-berry & blossoms
    if (hasGardenExtras) {
        const signGroup = makeGroup('garden_sign_assembly');
        signGroup.position.set(L.rMound * 0.56, L.moundH * 0.78, L.rMound * 0.48);
        signGroup.rotation.set(-0.06, 0.42, -0.05);
        animGroup.add(signGroup);

        const stake = markNamedPart(makeMesh('garden_sign_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.74 * S, 0.065 * S, 0.016 * S, 2, 2.4)), matWood));
        stake.position.set(0, 0.25 * S, 0);
        signGroup.add(stake);

        const signBoard = markNamedPart(makeMesh('garden_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.052 * S, 0.016 * S, 2, 2.4)), matWood));
        signBoard.position.set(0, 0.50 * S, 0.036 * S);
        signGroup.add(signBoard);

        const pinGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.024 * S, 0.008 * S, 1, 2.4);
        for (const sx of [-0.18 * S, 0.18 * S]) {
            const pin = makeMesh(`garden_sign_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matIron);
            pin.position.set(sx, 0.50 * S, 0.062 * S);
            signGroup.add(pin);
        }
        pinGeo.dispose();

        mountSurfaceDecal('garden_sign_face', signBoard, signDecalMat, [0.48 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: signGroup
        });

        // Baby ripening side-berry nestled on opposite flank
        const babyGroup = makeGroup('baby_berry_cluster');
        babyGroup.position.set(-L.rMound * 0.52, L.moundH * 0.80, L.rMound * 0.36);
        babyGroup.rotation.set(0.14, 0.55, 0.18);
        animGroup.add(babyGroup);

        const babyPairs = [];
        for (let i = 0; i <= 14; i++) {
            const u = i / 14;
            const r = (u <= 0 || u >= 1) ? 0 : L.rBaby * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.78))), 0.72);
            babyPairs.push([r, u * L.babyH]);
        }
        const babyBody = markNamedPart(makeMesh('baby_berry_body', makeLatheProfile(babyPairs, 16), matBerry));
        babyGroup.add(babyBody);

        const babyStem = makeMesh('baby_berry_stem', makeTaperedTube([
            [0, L.babyH - 0.04 * S, 0],
            [0.02 * S, L.babyH + 0.08 * S, 0],
            [0.06 * S, L.babyH + 0.14 * S, -0.02 * S]
        ], [0.032 * S, 0.022 * S, 0.018 * S], 8, 6), matStem);
        babyGroup.add(babyStem);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + 0.4;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const miniSepal = makeMesh(`baby_calyx_sepal_${i + 1}`, makeTaperedTube([
                [0, L.babyH - 0.01 * S, 0],
                [ca * L.rBaby * 0.68, L.babyH * 0.90, sa * L.rBaby * 0.68],
                [ca * L.rBaby * 1.08, L.babyH * 0.82, sa * L.rBaby * 1.08]
            ], [0.045 * S, 0.052 * S, 0.012 * S], 6, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }), matLeaf);
            babyGroup.add(miniSepal);
        }

        // Three 5-petal white garden blossoms with warm glowing pollen centers
        const petalGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.92, scaleY: 0.36, scaleZ: 1.35 });
        const coreGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
        const blossomCoords = [
            [-L.rMound * 0.56, L.moundH * 0.88, -L.rMound * 0.26, 0.26, -0.22],
            [L.rMound * 0.50, L.moundH * 0.86, -L.rMound * 0.44, -0.20, 0.24],
            [0.14 * S, L.moundH * 0.86, L.rMound * 0.62, 0.24, 0.08]
        ];
        for (let b = 0; b < blossomCoords.length; b++) {
            const [bx, by, bz, tiltX, tiltZ] = blossomCoords[b];
            const bStem = makeMesh(`blossom_stem_${b + 1}`, makeTaperedTube([
                [bx * 0.86, by - 0.08 * S, bz * 0.86],
                [bx * 0.96, by + 0.06 * S, bz * 0.96],
                [bx, by + 0.16 * S, bz]
            ], [0.022 * S, 0.016 * S, 0.014 * S], 6, 6), matStem);
            animGroup.add(bStem);

            const flowerHead = makeGroup(`garden_blossom_${b + 1}`);
            flowerHead.position.set(bx, by + 0.16 * S, bz);
            flowerHead.rotation.set(tiltX, b * 1.1, tiltZ);
            animGroup.add(flowerHead);

            const pollen = makeMesh(`blossom_pollen_${b + 1}`, coreGeo, matNectar, false);
            pollen.position.set(0, 0.016 * S, 0);
            flowerHead.add(pollen);

            for (let p = 0; p < 5; p++) {
                const pang = (p / 5) * Math.PI * 2;
                const petal = makeMesh(`blossom_${b + 1}_petal_${p + 1}`, petalGeo, matBlossom);
                petal.position.set(Math.cos(pang) * 0.068 * S, 0.008 * S, Math.sin(pang) * 0.068 * S);
                petal.rotation.y = -pang + Math.PI * 0.5;
                flowerHead.add(petal);
            }
        }
        petalGeo.dispose();
        coreGeo.dispose();
    }

    // 4. Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.moundH, L.rMound * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.moundH + L.berryH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.moundH + L.berryH * 0.55, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(berryBody, { name: 'col_berry_main', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_garden_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}