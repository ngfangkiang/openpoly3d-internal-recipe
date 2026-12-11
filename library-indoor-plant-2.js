// Asset: library_indoor_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted mid-century library fiddle-leaf fig in ribbed glazed planter with brass grow-lamp & botanical volumes.

export const meta = {
    id: 'library_indoor_plant',
    name: 'Library Indoor Plant',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interior_decor', 'library_prop', 'botanical_lighting'],
    sceneTags: ['library', 'plant', 'planter', 'interior', 'cozy', 'fiddle_leaf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_terracotta', options: ['walnut_terracotta', 'emerald_brass', 'ivory_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plantHeight: { type: 'number', group: 'proportion', default: 1.30, min: 0.95, max: 1.65, step: 0.10 },
        hasWoodStand: { type: 'boolean', group: 'structure', default: true },
        hasGrowLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Library Fig', values: { colorway: 'walnut_terracotta', accentColor: '', plantHeight: 1.30, hasWoodStand: true, hasGrowLamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Nook', values: { colorway: 'ivory_ceramic', accentColor: '', plantHeight: 0.95, hasWoodStand: false, hasGrowLamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atrium Planter', values: { colorway: 'emerald_brass', accentColor: '', plantHeight: 1.65, hasWoodStand: true, hasGrowLamp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Grow Lamp', values: { colorway: 'walnut_terracotta', accentColor: '#FF9E2C', plantHeight: 1.35, hasWoodStand: true, hasGrowLamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floor Ceramic Vessel', values: { colorway: 'ivory_ceramic', accentColor: '#FFF2A6', plantHeight: 1.20, hasWoodStand: false, hasGrowLamp: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_armchair', 'library_oak_bookshelf', 'library_brass_floor_lamp', 'library_study_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_terracotta', 'emerald_brass', 'ivory_ceramic'], 'walnut_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plantHeight = clamp(options.plantHeight, 0.95, 1.65, 1.30);
    const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
    const hasGrowLamp = options.hasGrowLamp !== undefined ? Boolean(options.hasGrowLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plantHeight, hasWoodStand, hasGrowLamp, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_terracotta: {
            pot: '#B85D3B', potRim: '#9E4B2E', wood: '#6E4726', brass: '#D4A24C',
            leafDark: '#2E6F40', leafBright: '#56A846', bookA: '#7A2E3A', bookB: '#2D5A4C', glow: '#FF9E2C'
        },
        emerald_brass: {
            pot: '#235347', potRim: '#1B4037', wood: '#5A3A22', brass: '#DEB156',
            leafDark: '#2A6B3E', leafBright: '#61B54E', bookA: '#8B3A2B', bookB: '#2E4A78', glow: '#FFE394'
        },
        ivory_ceramic: {
            pot: '#EAE2D3', potRim: '#D8CEBC', wood: '#9C6B3F', brass: '#C99B48',
            leafDark: '#347A48', leafBright: '#6BBF59', bookA: '#3B5978', bookB: '#914B3C', glow: '#FFF2A6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standLift = hasWoodStand ? 0.16 * S : 0.0;
    const potH = 0.34 * S;
    const saucerH = 0.036 * S;
    const potBaseY = standLift + saucerH - 0.008 * S;
    const potRimY = potBaseY + potH;
    const targetTopY = plantHeight * S;
    const canopySpanH = Math.max(0.45 * S, targetTopY - potRimY);

    const L = strictLayout({
        S, standLift, saucerH, potH, potBaseY, potRimY, targetTopY, canopySpanH,
        rPotBase: 0.145 * S, rPotBelly: 0.205 * S, rPotTop: 0.195 * S, rSaucer: 0.185 * S,
        rStandLeg: 0.019 * S, standLegOut: 0.215 * S, standTopY: standLift + 0.20 * S,
        soilY: potRimY - 0.035 * S, rSoil: 0.172 * S,
        bookW: 0.18 * S, bookD: 0.24 * S, bookH: 0.036 * S,
        bookX: 0.33 * S, bookZ: 0.16 * S
    });

    const matPot = makeMat('mat_planter_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.44, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matPotTrim = makeMat('mat_planter_saucer', 'secondary_trim', {
        color: pal.potRim, roughness: 0.50, metalness: 0.03
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBark = makeMat('mat_plant_bark', 'wood_natural', {
        color: '#6B4E35', roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
        color: '#3D2E24', roughness: 0.91, metalness: 0.02
    });
    const matPebble = makeMat('mat_river_pebble', 'stone_mineral', {
        color: '#8D939B', roughness: 0.78, metalness: 0.04
    });
    const matLeafDark = makeMat('mat_leaf_mature', 'organic_skin', {
        color: pal.leafDark, roughness: 0.40, metalness: 0.04
    });
    const matLeafBright = makeMat('mat_leaf_young', 'cloth_accent', {
        color: pal.leafBright, roughness: 0.45, metalness: 0.03
    });
    const matBrass = makeMat('mat_library_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_book_cover_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_cover_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F3EAD8', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_growlamp_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_botanical_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C99B48';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E18';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#2B1C0E';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FICUS LYRATA', w * 0.5, h * 0.38, w - 72);
        ctx.font = '600 30px Georgia, serif';
        ctx.fillText('BIBLIOTHECA · SEC. IV', w * 0.5, h * 0.70, w - 72);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_planter_pot) matByName.mat_planter_pot.color.set(p.pot);
        if (matByName.mat_planter_saucer) matByName.mat_planter_saucer.color.set(p.potRim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_library_brass) matByName.mat_library_brass.color.set(p.brass);
        if (matByName.mat_leaf_mature) matByName.mat_leaf_mature.color.set(p.leafDark);
        if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafBright);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_growlamp_bulb) {
            matByName.mat_growlamp_bulb.color.set(g);
            setDayEmissive(matByName.mat_growlamp_bulb, g, 0.28);
            setNightEmissive(matByName.mat_growlamp_bulb, g, 1.55);
        }
    });

    // 1. Optional Mid-Century Turned Wood Plant Stand
    if (hasWoodStand) {
        const standGroup = makeGroup('plant_wood_stand');
        animGroup.add(standGroup);
        const legGeo = makeLatheProfile([
            [0, 0], [L.rStandLeg * 0.72, 0], [L.rStandLeg * 0.95, 0.06 * S],
            [L.rStandLeg * 1.10, L.standTopY - 0.02 * S], [L.rStandLeg * 0.85, L.standTopY], [0, L.standTopY]
        ], 10);
        const ferGeo = makeLatheProfile([
            [0, 0], [L.rStandLeg * 0.76, 0], [L.rStandLeg * 0.98, 0.055 * S], [0, 0.055 * S]
        ], 10);

        for (let i = 0; i < 4; i++) {
            const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
            const lx = Math.cos(ang) * L.standLegOut;
            const lz = Math.sin(ang) * L.standLegOut;
            const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`stand_ferrule_${i + 1}`, ferGeo, matBrass);
            fer.position.set(lx, 0, lz);
            standGroup.add(leg, fer);
        }
        legGeo.dispose();
        ferGeo.dispose();

        const barLen = L.standLegOut * 2.02;
        const crossA = markNamedPart(makeMesh('stand_crossbar_a', makeRoundedBox(barLen, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.5), matWood));
        crossA.position.set(0, L.standLift - 0.006 * S, 0);
        crossA.rotation.y = Math.PI * 0.25;
        const crossB = makeMesh('stand_crossbar_b', makeRoundedBox(barLen, 0.026 * S, 0.030 * S, 0.008 * S, 2, 2.5), matWood);
        crossB.position.set(0, L.standLift - 0.012 * S, 0);
        crossB.rotation.y = -Math.PI * 0.25;
        standGroup.add(crossA, crossB);

        const cradleRingGeo = makeLatheProfile([
            [0, 0], [L.rPotBelly + 0.022 * S, 0], [L.rPotBelly + 0.026 * S, 0.014 * S],
            [L.rPotBelly + 0.022 * S, 0.028 * S], [L.rPotBelly - 0.006 * S, 0.028 * S],
            [L.rPotBelly - 0.006 * S, 0.004 * S], [0, 0.004 * S]
        ], 20);
        const cradleRing = makeMesh('stand_cradle_ring', cradleRingGeo, matWood);
        cradleRing.position.set(0, L.standTopY - 0.026 * S, 0);
        standGroup.add(cradleRing);
        cradleRingGeo.dispose();
    }

    // 2. Sculpted Glazed Ceramic Saucer, Ribbed Planter Pot & Brass Collar
    const saucerGeo = makeLatheProfile([
        [0, 0], [L.rSaucer * 0.86, 0], [L.rSaucer, L.saucerH * 0.65],
        [L.rSaucer * 0.96, L.saucerH], [L.rSaucer * 0.84, L.saucerH * 0.45], [0, L.saucerH * 0.45]
    ], 20);
    const saucer = markNamedPart(makeMesh('planter_saucer', saucerGeo, matPotTrim));
    saucer.position.set(0, L.standLift, 0);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBase, 0],
        [L.rPotBase * 1.16, L.potH * 0.14],
        [L.rPotBelly * 0.96, L.potH * 0.34],
        [L.rPotBelly, L.potH * 0.56],
        [L.rPotBelly * 0.98, L.potH * 0.78],
        [L.rPotTop * 1.05, L.potH * 0.88],
        [L.rPotTop * 1.07, L.potH * 0.96],
        [L.rPotTop * 0.98, L.potH],
        [L.rPotTop * 0.88, L.potH],
        [L.rPotTop * 0.85, L.potH * 0.82],
        [0, L.potH * 0.82]
    ], 24);
    const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
    potMesh.position.set(0, L.potBaseY, 0);
    animGroup.add(potMesh);
    potGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rPotBelly * 0.97, 0], [L.rPotBelly * 1.03, 0.004 * S],
        [L.rPotBelly * 1.03, 0.022 * S], [L.rPotBelly * 0.97, 0.026 * S]
    ], 24);
    const brassBand = markNamedPart(makeMesh('planter_brass_band', bandGeo, matBrass));
    brassBand.position.set(0, L.potBaseY + L.potH * 0.76, 0);
    animGroup.add(brassBand);
    bandGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'planter_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    plaqueFrame.position.set(0, L.potBaseY + L.potH * 0.775, L.rPotBelly * 1.015);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('planter_plaque_text', plaqueFrame, plaqueDecalMat, [0.102 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 3. Soil Mound & Decorative River Pebbles
    const soilGeo = makeSmoothBlob(L.rSoil, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 17 });
    const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilY, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleCoords = [
        [0.09, 0.06, 0.022], [-0.10, 0.05, 0.020], [0.04, -0.10, 0.024],
        [-0.08, -0.08, 0.019], [0.12, -0.02, 0.018], [-0.02, 0.11, 0.021]
    ];
    pebbleCoords.forEach(([px, pz, pr], idx) => {
        const pGeo = makeSmoothBlob(pr * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.0, scaleX: 1.15, scaleY: 0.55, scaleZ: 0.95, seed: 31 + idx * 7 });
        const peb = makeMesh(`soil_pebble_${idx + 1}`, pGeo, matPebble);
        peb.position.set(px * S, L.soilY + 0.022 * S, pz * S);
        peb.rotation.set(0, rand() * Math.PI, 0);
        animGroup.add(peb);
        pGeo.dispose();
    });

    // 4. Multi-Stem Woody Trunks & Fiddle-Leaf Canopy
    const fiddleLeafProfile = [
        [0.0, 0.0],
        [0.032 * S, 0.025 * S],
        [0.048 * S, 0.075 * S],
        [0.036 * S, 0.115 * S],
        [0.066 * S, 0.175 * S],
        [0.062 * S, 0.230 * S],
        [0.032 * S, 0.268 * S],
        [0.0, 0.285 * S],
        [-0.032 * S, 0.268 * S],
        [-0.062 * S, 0.230 * S],
        [-0.066 * S, 0.175 * S],
        [-0.036 * S, 0.115 * S],
        [-0.048 * S, 0.075 * S],
        [-0.032 * S, 0.025 * S]
    ];
    const baseLeafGeo = makeBeveledExtrude(fiddleLeafProfile, 0.008 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    });

    const stemSpecs = [
        {
            name: 'stem_central',
            pts: [
                [0.0, L.soilY - 0.05 * S, 0.0],
                [0.018 * S, L.soilY + L.canopySpanH * 0.30, 0.012 * S],
                [-0.015 * S, L.soilY + L.canopySpanH * 0.62, -0.010 * S],
                [0.010 * S, L.soilY + L.canopySpanH * 0.88, 0.008 * S]
            ],
            radii: [0.022 * S, 0.016 * S, 0.012 * S, 0.008 * S],
            leafCount: 11, leafScaleBase: 1.02
        },
        {
            name: 'stem_left',
            pts: [
                [0.038 * S, L.soilY - 0.05 * S, 0.025 * S],
                [0.088 * S, L.soilY + L.canopySpanH * 0.26, 0.055 * S],
                [0.135 * S, L.soilY + L.canopySpanH * 0.54, 0.070 * S],
                [0.155 * S, L.soilY + L.canopySpanH * 0.72, 0.052 * S]
            ],
            radii: [0.018 * S, 0.013 * S, 0.010 * S, 0.007 * S],
            leafCount: 8, leafScaleBase: 0.86
        },
        {
            name: 'stem_rear_right',
            pts: [
                [-0.042 * S, L.soilY - 0.05 * S, -0.028 * S],
                [-0.095 * S, L.soilY + L.canopySpanH * 0.28, -0.060 * S],
                [-0.132 * S, L.soilY + L.canopySpanH * 0.56, -0.082 * S],
                [-0.120 * S, L.soilY + L.canopySpanH * 0.76, -0.068 * S]
            ],
            radii: [0.018 * S, 0.013 * S, 0.010 * S, 0.007 * S],
            leafCount: 8, leafScaleBase: 0.88
        }
    ];

    const goldenAngle = 2.39996323;
    let leafIdx = 0;

    stemSpecs.forEach((st, sIdx) => {
        const trunkGeo = makeTaperedTube(st.pts, st.radii, 12, 8, { profile: 'round', capEnds: true });
        const trunkMesh = markNamedPart(makeMesh(st.name, trunkGeo, matBark));
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        const curve = new THREE.CatmullRomCurve3(st.pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
        for (let i = 0; i < st.leafCount; i++) {
            leafIdx++;
            const u = 0.28 + (i / Math.max(1, st.leafCount - 1)) * 0.70;
            const anchor = curve.getPoint(u);
            const az = sIdx * 2.1 + i * goldenAngle;
            const outDirX = Math.cos(az);
            const outDirZ = Math.sin(az);
            const petioleLen = (0.055 + (1 - u) * 0.045) * S;
            const tipPos = [
                anchor.x + outDirX * petioleLen,
                anchor.y + (0.025 + u * 0.032) * S,
                anchor.z + outDirZ * petioleLen
            ];
            makeStrutBetween(
                `petiole_${leafIdx}`,
                [anchor.x, anchor.y, anchor.z],
                tipPos,
                [0.0055 * S, 0.0040 * S],
                matBark,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 5 }
            );

            const isYoung = u > 0.82;
            const lScale = st.leafScaleBase * (isYoung ? 0.68 : (0.84 + (1 - u) * 0.30));
            const leafHolder = makeGroup(`leaf_holder_${leafIdx}`);
            leafHolder.position.set(tipPos[0], tipPos[1], tipPos[2]);
            leafHolder.rotation.order = 'YXZ';
            leafHolder.rotation.y = Math.atan2(outDirX, outDirZ);
            leafHolder.rotation.x = 0.42 + (1 - u) * 0.48 + (rand() - 0.5) * 0.14;
            leafHolder.rotation.z = (rand() - 0.5) * 0.24;

            const leafMesh = makeMesh(`fiddle_leaf_${leafIdx}`, baseLeafGeo, isYoung ? matLeafBright : matLeafDark);
            leafMesh.scale.set(lScale, lScale, 1.0);
            leafMesh.position.set(0, -0.010 * S, 0);
            leafHolder.add(leafMesh);
            animGroup.add(leafHolder);
        }
    });

    // 5. Trailing Understory Ivy Sprigs Over Pot Rim
    const ivyAngles = [0.35, 1.45, 2.65, 3.85, 5.15];
    ivyAngles.forEach((ang, idx) => {
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const rIn = L.rSoil * 0.68;
        const rRim = L.rPotTop * 1.09;
        const rDrop = L.rPotTop * 1.18;
        const vinePts = [
            [cx * rIn, L.soilY - 0.01 * S, cz * rIn],
            [cx * rRim, L.potRimY + 0.022 * S, cz * rRim],
            [cx * rDrop, L.potRimY - 0.055 * S, cz * rDrop],
            [cx * (rDrop + 0.015 * S), L.potRimY - (0.11 + (idx % 2) * 0.04) * S, cz * (rDrop + 0.015 * S)]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.006 * S, 0.005 * S, 0.004 * S, 0.003 * S], 8, 5, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`ivy_vine_${idx + 1}`, vineGeo, matBark));
        vineGeo.dispose();

        for (let k = 1; k <= 3; k++) {
            const pt = vinePts[k];
            const ivyLeaf = makeMesh(`ivy_leaf_${idx + 1}_${k}`, baseLeafGeo, k === 3 ? matLeafBright : matLeafDark);
            ivyLeaf.position.set(pt[0], pt[1], pt[2]);
            ivyLeaf.rotation.order = 'YXZ';
            ivyLeaf.rotation.y = Math.atan2(cx, cz) + (k % 2 === 0 ? 0.55 : -0.55);
            ivyLeaf.rotation.x = 1.15 + k * 0.25;
            ivyLeaf.scale.set(0.32, 0.30, 1.0);
            animGroup.add(ivyLeaf);
        }
    });
    baseLeafGeo.dispose();

    // 6. Optional Arched Brass Library Grow Lamp
    if (hasGrowLamp) {
        const lampAng = -Math.PI * 0.72;
        const clX = Math.cos(lampAng) * (L.rPotTop * 1.02);
        const clZ = Math.sin(lampAng) * (L.rPotTop * 1.02);
        const clampBox = markNamedPart(makeMesh(
            'growlamp_rim_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.056 * S, 0.008 * S, 2, 2.5)),
            matBrass
        ));
        clampBox.position.set(clX, L.potRimY - 0.008 * S, clZ);
        clampBox.rotation.y = Math.atan2(clX, clZ);
        animGroup.add(clampBox);

        const lampTopY = L.potRimY + L.canopySpanH * 0.94;
        const neckPts = [
            [clX, L.potRimY + 0.012 * S, clZ],
            [clX * 1.28, L.potRimY + L.canopySpanH * 0.45, clZ * 1.28],
            [clX * 0.96, lampTopY + 0.06 * S, clZ * 0.96],
            [clX * 0.35, lampTopY + 0.04 * S, clZ * 0.35],
            [clX * 0.16, lampTopY - 0.03 * S, clZ * 0.16]
        ];
        const neckGeo = makeTaperedTube(neckPts, 0.0085 * S, 16, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('growlamp_gooseneck', neckGeo, matBrass)));
        neckGeo.dispose();

        const shadePos = neckPts[neckPts.length - 1];
        const shadeGeo = makeLatheProfile([
            [0, 0.088 * S], [0.028 * S, 0.088 * S], [0.038 * S, 0.065 * S],
            [0.082 * S, 0.006 * S], [0.074 * S, 0.0], [0.030 * S, 0.058 * S], [0, 0.058 * S]
        ], 16);
        const shadeMesh = markNamedPart(makeMesh('growlamp_shade', shadeGeo, matBrass));
        shadeMesh.position.set(shadePos[0], shadePos[1] - 0.072 * S, shadePos[2]);
        shadeMesh.rotation.set(0.18, lampAng, -0.14);
        animGroup.add(shadeMesh);
        shadeGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        const bulbMesh = markNamedPart(makeMesh('growlamp_bulb', bulbGeo, matGlow, false));
        bulbMesh.position.set(shadePos[0], shadePos[1] - 0.048 * S, shadePos[2]);
        animGroup.add(bulbMesh);
        bulbGeo.dispose();
    }

    // 7. Stacked Vintage Botanical Library Volumes (Floor Accent)
    const book1 = markNamedPart(makeMesh(
        'library_book_bottom',
        makeRoundedBox(L.bookW, L.bookH, L.bookD, 0.006 * S, 2, 2.5),
        matBookA
    ));
    book1.position.set(L.bookX, L.bookH * 0.5, L.bookZ);
    book1.rotation.y = 0.28;
    const pages1 = makeMesh('library_book_pages_1', makeRoundedBox(L.bookW - 0.012 * S, L.bookH - 0.009 * S, L.bookD - 0.012 * S, 0.002 * S, 1, 2.6), matPages);
    pages1.position.set(0.008 * S, 0, 0);
    book1.add(pages1);

    const book2 = markNamedPart(makeMesh(
        'library_book_top',
        makeRoundedBox(L.bookW * 0.90, L.bookH * 0.88, L.bookD * 0.90, 0.005 * S, 2, 2.5),
        matBookB
    ));
    book2.position.set(L.bookX - 0.008 * S, L.bookH + L.bookH * 0.44 - 0.002 * S, L.bookZ + 0.006 * S);
    book2.rotation.y = 0.46;
    const pages2 = makeMesh('library_book_pages_2', makeRoundedBox(L.bookW * 0.84, L.bookH * 0.64, L.bookD * 0.84, 0.002 * S, 1, 2.6), matPages);
    pages2.position.set(0.007 * S, 0, 0);
    book2.add(pages2);
    animGroup.add(book1, book2);

    // 8. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [L.bookX - 0.008 * S, L.bookH * 1.88, L.bookZ + 0.006 * S], [0, 0.46, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, L.soilY + 0.03 * S, L.rSoil * 0.55], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addCollider({
        name: 'col_planter_vessel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.potRimY * 0.5, 0],
        halfExtents: [L.standLegOut * 1.05, L.potRimY * 0.5, L.standLegOut * 1.05],
        layer: 'prop'
    });
    addCollider({
        name: 'col_foliage_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.potRimY + L.canopySpanH * 0.52, 0],
        radius: Math.max(0.30 * S, L.canopySpanH * 0.44),
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}