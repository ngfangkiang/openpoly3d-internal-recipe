// Asset: office_potted_ficus | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Sculpted indoor office ficus in a glazed planter with optional wood stand & halo LED grow light.

export const meta = {
    id: 'office_potted_ficus',
    name: 'Office Potted Ficus',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['office_decor', 'botanical_accent', 'ambient_grow_light'],
    sceneTags: ['plant', 'ficus', 'office', 'planter', 'decor', 'indoor_tree', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_cream', options: ['ceramic_cream', 'terracotta_walnut', 'matte_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        treeHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.10 },
        hasWoodStand: { type: 'boolean', group: 'structure', default: true },
        hasGrowLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cream Ceramic & Halo Light',
            values: { colorway: 'ceramic_cream', accentColor: '', treeHeight: 1.65, hasWoodStand: true, hasGrowLight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Terracotta Floor Pot',
            values: { colorway: 'terracotta_walnut', accentColor: '', treeHeight: 1.30, hasWoodStand: false, hasGrowLight: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Executive Slate Ficus',
            values: { colorway: 'matte_slate', accentColor: '', treeHeight: 2.00, hasWoodStand: true, hasGrowLight: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Grow Lamp',
            values: { colorway: 'matte_slate', accentColor: '#FF9E2C', treeHeight: 1.75, hasWoodStand: true, hasGrowLight: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Terracotta with Grow Ring',
            values: { colorway: 'terracotta_walnut', accentColor: '#7CE8A5', treeHeight: 1.55, hasWoodStand: false, hasGrowLight: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['office_ergonomic_chair', 'office_standing_desk', 'office_bookshelf_unit', 'office_espresso_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeCurvedPatch, makeBranchingTree,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_cream', 'terracotta_walnut', 'matte_slate'], 'ceramic_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const treeHeight = clamp(options.treeHeight, 1.30, 2.00, 1.65);
    const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
    const hasGrowLight = options.hasGrowLight !== undefined ? Boolean(options.hasGrowLight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, treeHeight, hasWoodStand, hasGrowLight, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_cream: {
            pot: '#F2ECE1', potBand: '#D4A24C', wood: '#B98A58', bark: '#6E5038',
            soil: '#3D2E24', pebbleA: '#B8B3A8', pebbleB: '#7F848C',
            leafDeep: '#245B35', leafMid: '#377E45', leafBright: '#5CA34B',
            metal: '#D4A24C', lampBody: '#2D323A', glow: '#FFF0C2'
        },
        terracotta_walnut: {
            pot: '#B86245', potBand: '#8C442E', wood: '#6E4726', bark: '#624530',
            soil: '#382A20', pebbleA: '#D5C7B2', pebbleB: '#91877B',
            leafDeep: '#215432', leafMid: '#347640', leafBright: '#589C48',
            metal: '#C99648', lampBody: '#352D28', glow: '#FFAE42'
        },
        matte_slate: {
            pot: '#3E4652', potBand: '#B8C4D0', wood: '#523B2B', bark: '#5E4634',
            soil: '#332822', pebbleA: '#A6AEB8', pebbleB: '#666E78',
            leafDeep: '#1E5233', leafMid: '#2F7242', leafBright: '#4F9850',
            metal: '#B8C4D0', lampBody: '#22262E', glow: '#9AE6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const potH = 0.34 * S;
    const standCradleY = hasWoodStand ? 0.145 * S : 0.022 * S;
    const potBaseY = standCradleY - 0.008 * S;
    const potTopY = potBaseY + potH;
    const soilTopY = potTopY - 0.042 * S;
    const targetTopY = treeHeight * S;
    const trunkHeight = Math.max(0.56 * S, (targetTopY - soilTopY) * 0.62);

    const L = strictLayout({
        S,
        potH,
        standCradleY,
        potBaseY,
        potTopY,
        soilTopY,
        rPotBot: 0.145 * S,
        rPotBelly: 0.205 * S,
        rPotTop: 0.192 * S,
        rPotInner: 0.168 * S,
        saucerH: 0.032 * S,
        rSaucer: 0.178 * S,
        standLegH: 0.265 * S,
        rStandRing: 0.212 * S,
        trunkBaseY: soilTopY - 0.030 * S,
        trunkHeight,
        rTrunkBase: 0.046 * S,
        canopySpread: 0.32 * S,
        rHalo: 0.115 * S,
        hasWoodStand,
        hasGrowLight
    });

    const matPot = makeMat('mat_ficus_pot', 'primary_surface', {
        color: pal.pot,
        roughness: colorway === 'terracotta_walnut' ? 0.72 : 0.42,
        metalness: 0.03
    });
    const matBrass = makeMat('mat_ficus_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_ficus_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBark = makeMat('mat_ficus_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matSoil = makeMat('mat_ficus_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0
    });
    const matPebbleA = makeMat('mat_ficus_pebble_a', 'stone_mineral', {
        color: pal.pebbleA, roughness: 0.62, metalness: 0.02
    });
    const matPebbleB = makeMat('mat_ficus_pebble_b', 'stone_mineral', {
        color: pal.pebbleB, roughness: 0.68, metalness: 0.02
    });
    const matLeafDeep = makeMat('mat_ficus_leaf_deep', 'organic_skin', {
        color: pal.leafDeep, roughness: 0.48, metalness: 0.02
    });
    const matLeafMid = makeMat('mat_ficus_leaf_mid', 'organic_skin', {
        color: pal.leafMid, roughness: 0.44, metalness: 0.02
    });
    const matLeafBright = makeMat('mat_ficus_leaf_bright', 'organic_skin', {
        color: pal.leafBright, roughness: 0.40, metalness: 0.02
    });
    const matLampBody = makeMat('mat_ficus_lamp_body', 'secondary_trim', {
        color: pal.lampBody, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_ficus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ficus_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = `700 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FICUS BENJAMINA', w * 0.5, h * 0.40, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('OFFICE BOTANICAL · 04', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ficus_pot) {
            matByName.mat_ficus_pot.color.set(p.pot);
            matByName.mat_ficus_pot.roughness = applied.colorway === 'terracotta_walnut' ? 0.72 : 0.42;
        }
        if (matByName.mat_ficus_brass) matByName.mat_ficus_brass.color.set(p.metal);
        if (matByName.mat_ficus_stand_wood) matByName.mat_ficus_stand_wood.color.set(p.wood);
        if (matByName.mat_ficus_bark) matByName.mat_ficus_bark.color.set(p.bark);
        if (matByName.mat_ficus_soil) matByName.mat_ficus_soil.color.set(p.soil);
        if (matByName.mat_ficus_pebble_a) matByName.mat_ficus_pebble_a.color.set(p.pebbleA);
        if (matByName.mat_ficus_pebble_b) matByName.mat_ficus_pebble_b.color.set(p.pebbleB);
        if (matByName.mat_ficus_leaf_deep) matByName.mat_ficus_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_ficus_leaf_mid) matByName.mat_ficus_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_ficus_leaf_bright) matByName.mat_ficus_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_ficus_lamp_body) matByName.mat_ficus_lamp_body.color.set(p.lampBody);
        if (matByName.mat_ficus_glow) {
            matByName.mat_ficus_glow.color.set(g);
            setDayEmissive(matByName.mat_ficus_glow, g, 0.25);
            setNightEmissive(matByName.mat_ficus_glow, g, 1.55);
        }
    });

    // 1. Base Stand or Floor Drip Saucer
    if (L.hasWoodStand) {
        const legGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.017 * S, 0.045 * S],
            [0.021 * S, L.standLegH - 0.012 * S], [0.016 * S, L.standLegH], [0, L.standLegH]
        ], 12);
        const ferruleGeo = makeLatheProfile([
            [0, 0], [0.0155 * S, 0], [0.0185 * S, 0.042 * S], [0, 0.042 * S]
        ], 12);

        const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        const legTags = ['fl', 'bl', 'br', 'fr'];
        for (let i = 0; i < 4; i++) {
            const ang = legAngles[i];
            const lx = Math.cos(ang) * L.rStandRing;
            const lz = Math.sin(ang) * L.rStandRing;
            const leg = markNamedPart(makeMesh(`ficus_stand_leg_${legTags[i]}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`ficus_stand_ferrule_${legTags[i]}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        legGeo.dispose();
        ferruleGeo.dispose();

        const barLen = L.rStandRing * 2.02;
        const barA = markNamedPart(makeMesh(
            'ficus_stand_crossbar_a',
            makeRoundedBox(barLen, 0.026 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness),
            matWood
        ));
        barA.position.set(0, L.standCradleY - 0.013 * S, 0);
        barA.rotation.y = Math.PI * 0.25;

        const barB = makeMesh(
            'ficus_stand_crossbar_b',
            makeRoundedBox(barLen, 0.024 * S, 0.030 * S, 0.007 * S, 2, roleProfile.smoothness),
            matWood
        );
        barB.position.set(0, L.standCradleY - 0.021 * S, 0);
        barB.rotation.y = -Math.PI * 0.25;

        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rStandRing, L.standLegH - 0.028 * S, Math.sin(a) * L.rStandRing]);
        }
        const upperRing = markNamedPart(makeMesh(
            'ficus_stand_ring',
            makeTaperedTube(ringPts, 0.011 * S, 32, 8, { closed: true, profile: 'd_trim' }),
            matBrass
        ));
        animGroup.add(barA, barB, upperRing);
    } else {
        const saucerGeo = makeLatheProfile([
            [0, 0], [L.rSaucer * 0.92, 0], [L.rSaucer, L.saucerH * 0.72],
            [L.rSaucer * 0.96, L.saucerH], [L.rSaucer * 0.88, L.saucerH],
            [L.rSaucer * 0.82, L.saucerH * 0.45], [0, L.saucerH * 0.45]
        ], 24);
        const saucer = markNamedPart(makeMesh('ficus_drip_saucer', saucerGeo, matLampBody));
        animGroup.add(saucer);
        saucerGeo.dispose();
    }

    // 2. Sculpted Watertight Planter Pot with Rolled Lip & Brass Accent Band
    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBot * 0.88, 0],
        [L.rPotBot, 0.022 * S],
        [L.rPotBelly * 0.96, L.potH * 0.36],
        [L.rPotBelly, L.potH * 0.66],
        [L.rPotTop * 1.02, L.potH * 0.90],
        [L.rPotTop + 0.012 * S, L.potH * 0.96],
        [L.rPotTop + 0.004 * S, L.potH],
        [L.rPotInner + 0.006 * S, L.potH],
        [L.rPotInner, L.potH * 0.93],
        [L.rPotInner * 0.94, L.potH * 0.72],
        [0, L.potH * 0.72]
    ], 28);
    const potMesh = markNamedPart(makeMesh('ficus_planter_pot', potGeo, matPot));
    potMesh.position.set(0, L.potBaseY, 0);
    animGroup.add(potMesh);
    potGeo.dispose();

    const bandY = L.potBaseY + L.potH * 0.84;
    const rBand = L.rPotTop * 1.015;
    const bandPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        bandPts.push([Math.cos(a) * rBand, bandY, Math.sin(a) * rBand]);
    }
    const potBand = makeMesh(
        'ficus_pot_brass_band',
        makeTaperedTube(bandPts, 0.009 * S, 36, 8, { closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }),
        matBrass
    );
    animGroup.add(potBand);

    // Front Botanical Nameplate Plaque (+Z)
    const plaqueW = 0.115 * S;
    const plaqueH = 0.056 * S;
    const plaqueMesh = markNamedPart(makeMesh(
        'ficus_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    plaqueMesh.position.set(0, L.potBaseY + L.potH * 0.56, L.rPotBelly + 0.002 * S);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('ficus_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Rear Smart-Planter Moisture Sensor Module (-Z for back_34 detail)
    const sensorHousing = markNamedPart(makeMesh(
        'ficus_rear_sensor',
        makeRecessedPanel(0.068 * S, 0.082 * S, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S),
        matLampBody
    ));
    sensorHousing.rotation.y = Math.PI;
    sensorHousing.position.set(0, L.potBaseY + L.potH * 0.56, -L.rPotBelly + 0.002 * S);
    const sensorLed = makeMesh(
        'ficus_sensor_led',
        makeRoundedBox(0.022 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    sensorLed.position.set(0, L.potBaseY + L.potH * 0.58, -L.rPotBelly - 0.008 * S);
    animGroup.add(sensorHousing, sensorLed);

    // 3. Mounded Soil Bed, Decorative River Pebbles & Asymmetric Moisture Probe
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPotInner * 0.99, 0],
        [L.rPotInner * 0.97, 0.022 * S],
        [L.rPotInner * 0.62, 0.044 * S],
        [0, 0.052 * S]
    ], 20);
    const soilMesh = markNamedPart(makeMesh('ficus_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilTopY - 0.036 * S, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleCoords = [
        [0.088, 0.052, 0.024], [-0.095, 0.048, 0.022], [0.038, 0.110, 0.020],
        [-0.042, -0.105, 0.023], [0.108, -0.045, 0.021], [-0.102, -0.052, 0.025],
        [0.062, -0.092, 0.019], [-0.055, 0.098, 0.021], [0.012, -0.118, 0.018],
        [-0.120, 0.006, 0.020]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, rPeb] = pebbleCoords[i];
        const pGeo = makeSmoothBlob(rPeb * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2,
            scaleX: 1.18, scaleY: 0.52, scaleZ: 0.94, seed: 100 + i * 7
        });
        const peb = makeMesh(`ficus_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matPebbleA : matPebbleB);
        peb.position.set(px * S, L.soilTopY - 0.002 * S, pz * S);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
        pGeo.dispose();
    }

    // Asymmetric Brass Plant Care Tag Stake (+X, +Z)
    const stakeX = 0.098 * S;
    const stakeZ = 0.078 * S;
    makeStrutBetween(
        'ficus_care_stake_pin',
        [stakeX, L.soilTopY - 0.020 * S, stakeZ],
        [stakeX + 0.018 * S, L.soilTopY + 0.105 * S, stakeZ + 0.012 * S],
        0.004 * S,
        matBrass,
        { parent: animGroup, embed: 0.006 * S }
    );
    const careTag = makeMesh(
        'ficus_care_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.006 * S, 0.003 * S, 1, 2.4)),
        matBrass
    );
    careTag.position.set(stakeX + 0.022 * S, L.soilTopY + 0.108 * S, stakeZ + 0.014 * S);
    careTag.rotation.set(-0.22, 0.55, -0.14);
    animGroup.add(careTag);

    // 4. Sculpted Branching Ficus Trunk & Surface Root Tendrils
    const tree = makeBranchingTree('ficus_trunk', matBark, {
        trunkHeight: L.trunkHeight,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.55,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    markNamedPart(tree.trunkMesh);
    tree.group.position.set(0, L.trunkBaseY, 0);
    animGroup.add(tree.group);

    for (let r = 0; r < 3; r++) {
        const ang = r * (Math.PI * 2 / 3) + 0.4;
        const rootPts = [
            [Math.cos(ang) * 0.028 * S, L.trunkBaseY + 0.095 * S, Math.sin(ang) * 0.028 * S],
            [Math.cos(ang + 0.15) * 0.068 * S, L.soilTopY + 0.020 * S, Math.sin(ang + 0.15) * 0.068 * S],
            [Math.cos(ang + 0.25) * 0.105 * S, L.soilTopY - 0.018 * S, Math.sin(ang + 0.25) * 0.105 * S]
        ];
        const rootMesh = makeMesh(
            `ficus_surface_root_${r + 1}`,
            makeTaperedTube(rootPts, [0.018 * S, 0.012 * S, 0.006 * S], 10, 7, { capEnds: true }),
            matBark
        );
        animGroup.add(rootMesh);
    }

    // 5. Lush Layered Vinyl-Chibi Canopy Puffs & Glossy Sculpted Ficus Hero Leaves
    const leafMats = [matLeafDeep, matLeafMid, matLeafBright];
    let canopyTopY = L.trunkBaseY + L.trunkHeight;
    const tips = tree.branchTips || [];
    const puffCenters = [];

    for (let i = 0; i < tips.length; i++) {
        const tip = tips[i];
        const wx = tip.pos[0];
        const wy = L.trunkBaseY + tip.pos[1];
        const wz = tip.pos[2];
        const isHigh = wy > L.trunkBaseY + L.trunkHeight * 0.86;
        const rPuff = (isHigh ? 0.145 : 0.125) * S * (0.90 + (i % 3) * 0.10);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.6,
            scaleX: 1.18, scaleY: 0.78, scaleZ: 1.14, seed: 200 + i * 19
        });
        const puffMat = leafMats[isHigh ? 2 : (i % 2 === 0 ? 1 : 0)];
        const puff = makeMesh(`ficus_canopy_puff_${i + 1}`, puffGeo, puffMat);
        puff.position.set(wx, wy, wz);
        puff.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        animGroup.add(puff);
        puffGeo.dispose();

        puffCenters.push([wx, wy, wz, rPuff]);
        canopyTopY = Math.max(canopyTopY, wy + rPuff * 0.80);
    }

    // Central Crown Cap Puff for Cohesive Silhouette & Top-Down Fullness
    const crownCenterY = L.trunkBaseY + tree.canopyCenter[1] + 0.08 * S;
    const rCrown = 0.185 * S;
    const crownGeo = makeSmoothBlob(rCrown, {
        wSeg: 16, hSeg: 12, amp: 0.14, freq: 2.4,
        scaleX: 1.24, scaleY: 0.76, scaleZ: 1.20, seed: 512
    });
    const crownPuff = markNamedPart(makeMesh('ficus_canopy_crown', crownGeo, matLeafMid));
    crownPuff.position.set(tree.canopyCenter[0], crownCenterY, tree.canopyCenter[2]);
    animGroup.add(crownPuff);
    crownGeo.dispose();
    canopyTopY = Math.max(canopyTopY, crownCenterY + rCrown * 0.78);

    // Sculpted Glossy Ficus Hero Leaf Sprigs Tucked Into Outer Canopy
    const leafGeo = makeCurvedPatch(0.068 * S, 0.112 * S, 0.008 * S, 0.55, 0.85, { segX: 4, segY: 5, oval: 0.92 });
    const leafCount = Math.min(12, Math.max(8, puffCenters.length));
    for (let i = 0; i < leafCount; i++) {
        const host = puffCenters[i % puffCenters.length] || [0, crownCenterY, 0, rCrown];
        const az = (i / leafCount) * Math.PI * 2 + 0.35;
        const dist = host[3] * 0.78;
        const lx = host[0] + Math.cos(az) * dist;
        const ly = host[1] + (i % 2 === 0 ? 0.025 * S : -0.015 * S);
        const lz = host[2] + Math.sin(az) * dist;
        const leaf = makeMesh(`ficus_hero_leaf_${i + 1}`, leafGeo, i % 3 === 0 ? matLeafBright : matLeafMid);
        leaf.position.set(lx, ly, lz);
        leaf.rotation.set(0.42 + (rand() - 0.5) * 0.25, -az + Math.PI * 0.5, (rand() - 0.5) * 0.22);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 6. Optional Telescoping Halo LED Grow Light (Back-Left Arch)
    if (L.hasGrowLight) {
        const stemX = -L.rPotInner * 0.68;
        const stemZ = -L.rPotInner * 0.55;
        const haloY = canopyTopY + 0.075 * S;
        const haloX = tree.canopyCenter[0] - 0.02 * S;
        const haloZ = tree.canopyCenter[2] - 0.02 * S;

        const clampCollar = markNamedPart(makeMesh(
            'ficus_lamp_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.5)),
            matLampBody
        ));
        clampCollar.position.set(stemX, L.potTopY - 0.006 * S, stemZ);
        animGroup.add(clampCollar);

        const stemPts = [
            [stemX, L.soilTopY - 0.025 * S, stemZ],
            [stemX, L.potTopY + 0.10 * S, stemZ],
            [stemX - 0.075 * S, (L.potTopY + haloY) * 0.52, stemZ - 0.065 * S],
            [stemX - 0.045 * S, haloY + 0.025 * S, stemZ - 0.035 * S],
            [haloX - L.rHalo * 0.72, haloY, haloZ - L.rHalo * 0.68]
        ];
        const lampStem = markNamedPart(makeMesh(
            'ficus_lamp_stem',
            makeTaperedTube(stemPts, [0.009 * S, 0.0085 * S, 0.0075 * S, 0.0065 * S, 0.006 * S], 20, 8, { capEnds: true }),
            matBrass
        ));
        animGroup.add(lampStem);

        const haloPts = [];
        const glowPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            haloPts.push([haloX + Math.cos(a) * L.rHalo, haloY, haloZ + Math.sin(a) * L.rHalo]);
            glowPts.push([haloX + Math.cos(a) * (L.rHalo - 0.004 * S), haloY - 0.009 * S, haloZ + Math.sin(a) * (L.rHalo - 0.004 * S)]);
        }
        const haloRing = markNamedPart(makeMesh(
            'ficus_lamp_halo_ring',
            makeTaperedTube(haloPts, 0.011 * S, 36, 8, { closed: true, profile: 'd_trim' }),
            matLampBody
        ));
        const haloGlow = markNamedPart(makeMesh(
            'ficus_lamp_glow_ring',
            makeTaperedTube(glowPts, 0.006 * S, 32, 6, { closed: true }),
            matGlow,
            false
        ));
        animGroup.add(haloRing, haloGlow);
    }

    // 7. Sockets & Analytical Physics Colliders
    addSocket('interior_socket', animGroup, [0.07 * S, L.soilTopY + 0.005 * S, 0.07 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_ficus_pot',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.potTopY * 0.5, 0],
        radius: L.rPotBelly + 0.015 * S,
        height: Math.max(0.08 * S, L.potTopY - (L.rPotBelly + 0.015 * S) * 1.4),
        axis: 'y',
        layer: 'prop'
    });
    addCollider({
        name: 'col_ficus_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [tree.canopyCenter[0], crownCenterY - 0.04 * S, tree.canopyCenter[2]],
        radius: Math.max(0.28 * S, tree.canopyRadius * 0.95),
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