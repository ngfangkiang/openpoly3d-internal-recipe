// Asset: pomegranate_power_fruit | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi crimson pomegranate power fruit with split ruby-aril cavity, 6-petal calyx crown, power core, and orbiting aura ring.
// Rig: handheld_showcase (core_pivot + ring_1_pivot + pickup_center socket).

export const meta = {
    id: 'pomegranate_power_fruit',
    name: 'Pomegranate Power Fruit',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_consumable', 'vitality_buff'],
    sceneTags: ['pomegranate', 'fruit', 'powerup', 'pickup', 'vitality', 'ruby', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasAuraHalo: { type: 'boolean', group: 'structure', default: true },
        hasStemLeaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Vitality Fruit',
            values: { rarity: 'epic', accentColor: '', plumpness: 1.0, hasAuraHalo: true, hasStemLeaves: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Orchard Sprout',
            values: { rarity: 'rare', accentColor: '', plumpness: 0.88, hasAuraHalo: false, hasStemLeaves: true, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Ruby Harvest',
            values: { rarity: 'legendary', accentColor: '', plumpness: 1.16, hasAuraHalo: true, hasStemLeaves: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Heartglow',
            values: { rarity: 'epic', accentColor: '#FF3B6B', plumpness: 1.04, hasAuraHalo: true, hasStemLeaves: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunburst Relic Fruit',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', plumpness: 0.96, hasAuraHalo: false, hasStemLeaves: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'golden_vitality_nectar_vial',
        'starberry_speed_fruit',
        'dragonfruit_mana_orb',
        'gilded_harvest_pedestal'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasAuraHalo = options.hasAuraHalo !== undefined ? Boolean(options.hasAuraHalo) : true;
    const hasStemLeaves = options.hasStemLeaves !== undefined ? Boolean(options.hasStemLeaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumpness, hasAuraHalo, hasStemLeaves, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { rind: '#B83248', aril: '#FF4D79', brass: '#B8C4D0', leaf: '#3B8C5A', pith: '#F7E7C6', wood: '#6E4726' },
        epic: { rind: '#C92C44', aril: '#FF2E63', brass: '#D4A24C', leaf: '#459B52', pith: '#FFF1D0', wood: '#7C4F2B' },
        legendary: { rind: '#A81D3A', aril: '#FF6B2B', brass: '#E6B84C', leaf: '#2E8B57', pith: '#FFF6E0', wood: '#5A3A22' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const arilHex = resolveHex(accentColor, pal.aril);

    const L = strictLayout({
        S,
        plumpness,
        hasAuraHalo,
        hasStemLeaves,
        baseH: 0.036 * S,
        rBase: 0.118 * S * plumpness,
        bodyH: 0.265 * S,
        rBelly: 0.156 * S * plumpness,
        bodyCenterY: 0.036 * S + 0.132 * S,
        rCrown: 0.056 * S,
        crownH: 0.068 * S,
        crownBaseY: 0.036 * S + 0.252 * S,
        coreY: 0.036 * S + 0.252 * S + 0.054 * S,
        rCore: 0.032 * S,
        rRing: 0.156 * S * plumpness + 0.058 * S,
        rRingTube: 0.0075 * S,
        ringY: 0.036 * S + 0.145 * S,
        rMedallion: 0.028 * S
    });

    const matRind = makeMat('mat_fruit_rind', 'organic_skin', {
        color: pal.rind,
        roughness: 0.42,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.04
    });
    const matPith = makeMat('mat_fruit_pith', 'stone_mineral', {
        color: pal.pith,
        roughness: 0.86,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matSeedBed = makeMat('mat_fruit_seed_bed', 'organic_skin', {
        color: '#5C0E22',
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matAril = makeMat('mat_fruit_aril', 'emissive_core', {
        color: arilHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: arilHex,
        emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: arilHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: arilHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_fruit_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_fruit_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matLeaf = makeMat('mat_fruit_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matHalo = makeMat('mat_fruit_halo', 'emissive_core', {
        color: pal.brass,
        roughness: 0.20,
        metalness: 0.48,
        aoAxis: 'radial_y',
        emissive: arilHex,
        emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: arilHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: arilHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('decal_vitality_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#521122';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F6D377';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF5277';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.20, cy);
        ctx.lineTo(cx, cy + h * 0.28);
        ctx.lineTo(cx - w * 0.20, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('HP+', cx, cy + h * 0.24, w * 0.52);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.24, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.aril);
        if (matByName.mat_fruit_rind) matByName.mat_fruit_rind.color.set(p.rind);
        if (matByName.mat_fruit_pith) matByName.mat_fruit_pith.color.set(p.pith);
        if (matByName.mat_fruit_brass) matByName.mat_fruit_brass.color.set(p.brass);
        if (matByName.mat_fruit_leaf) matByName.mat_fruit_leaf.color.set(p.leaf);
        if (matByName.mat_fruit_wood) matByName.mat_fruit_wood.color.set(p.wood);
        if (matByName.mat_fruit_aril) {
            matByName.mat_fruit_aril.color.set(g);
            setDayEmissive(matByName.mat_fruit_aril, g, 0.36);
            setNightEmissive(matByName.mat_fruit_aril, g, 1.45);
        }
        if (matByName.mat_fruit_halo) {
            matByName.mat_fruit_halo.color.set(p.brass);
            setDayEmissive(matByName.mat_fruit_halo, g, 0.28);
            setNightEmissive(matByName.mat_fruit_halo, g, 1.25);
        }
    });

    const evalFruitR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.14) return L.rBelly * (0.56 + (t / 0.14) * 0.28);
        if (t < 0.52) return L.rBelly * (0.84 + Math.sin(((t - 0.14) / 0.38) * Math.PI * 0.5) * 0.16);
        if (t < 0.86) return L.rBelly * (1.0 - Math.pow((t - 0.52) / 0.34, 1.65) * 0.36);
        return L.rBelly * 0.64 - ((t - 0.86) / 0.14) * (L.rBelly * 0.64 - L.rCrown * 0.92);
    };

    // 1. Grounded Offering Base Pad & Gilded Cradle Ring
    const basePadGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.92, 0],
        [L.rBase * 0.98, L.baseH * 0.45],
        [L.rBase * 0.86, L.baseH * 0.95],
        [0, L.baseH * 0.95]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pomegranate_base_pad', basePadGeo, matWood)));
    basePadGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, L.baseH * 0.35],
        [L.rBase * 1.05, L.baseH * 0.48],
        [L.rBase * 1.08, L.baseH * 0.88],
        [L.rBase * 0.96, L.baseH * 1.32],
        [L.rBase * 0.78, L.baseH * 1.24],
        [L.rBase * 0.78, L.baseH * 0.35]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('pomegranate_base_ring', baseRingGeo, matBrass)));
    baseRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`pomegranate_base_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rBase * 1.04, L.baseH * 0.76, Math.sin(a) * L.rBase * 1.04);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 2. Primary Plump Pomegranate Body
    const bodyProfile = [[0, L.baseH * 0.72]];
    const bodySteps = 12;
    for (let i = 0; i <= bodySteps; i++) {
        const u = i / bodySteps;
        const y = L.baseH * 0.72 + u * L.bodyH;
        bodyProfile.push([evalFruitR(u), y]);
    }
    bodyProfile.push([0, L.baseH * 0.72 + L.bodyH]);
    const bodyGeo = makeLatheProfile(bodyProfile, 24);
    const bodyMesh = markNamedPart(makeMesh('pomegranate_body', bodyGeo, matRind));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 6 Subtle Organic Rind Lobe Ribs (gives sculptural hexagonal pomegranate silhouette from all angles)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.14;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 7; k++) {
            const u = 0.08 + (k / 7) * 0.84;
            const y = L.baseH * 0.72 + u * L.bodyH;
            const r = evalFruitR(u) - 0.004 * S;
            pts.push([c * r, y, s * r]);
            rads.push((0.010 + Math.sin(u * Math.PI) * 0.014) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`pomegranate_lobe_rib_${i + 1}`, ribGeo, matRind));
        ribGeo.dispose();
    }

    // 3. Iconic 6-Petal Pomegranate Calyx Crown
    const crownCollarGeo = makeLatheProfile([
        [0, L.crownBaseY - 0.014 * S],
        [L.rCrown * 1.06, L.crownBaseY - 0.010 * S],
        [L.rCrown * 0.94, L.crownBaseY + L.crownH * 0.38],
        [L.rCrown * 1.18, L.crownBaseY + L.crownH * 0.62],
        [L.rCrown * 0.84, L.crownBaseY + L.crownH * 0.62],
        [L.rCrown * 0.68, L.crownBaseY + L.crownH * 0.22],
        [0, L.crownBaseY + L.crownH * 0.18]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('pomegranate_crown_collar', crownCollarGeo, matRind)));
    crownCollarGeo.dispose();

    const calyxBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrown * 0.90, L.crownBaseY + 0.002 * S],
        [L.rCrown * 1.16, L.crownBaseY + 0.006 * S],
        [L.rCrown * 1.16, L.crownBaseY + 0.022 * S],
        [L.rCrown * 0.90, L.crownBaseY + 0.026 * S]
    ], 18));
    animGroup.add(makeMesh('pomegranate_calyx_band', calyxBandGeo, matBrass));
    calyxBandGeo.dispose();

    const sepalPts = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.016 * S, 0.032 * S],
        [0, 0.056 * S],
        [-0.016 * S, 0.032 * S]
    ];
    const sepalGeo = makeBeveledExtrude(sepalPts, 0.011 * S, 0.0035 * S, { bevelSegments: 2, cornerRadius: 0.003 * S });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const sepal = makeMesh(`pomegranate_calyx_sepal_${i + 1}`, sepalGeo, matRind);
        const rAnchor = L.rCrown * 0.92;
        sepal.position.set(Math.sin(ang) * rAnchor, L.crownBaseY + L.crownH * 0.34, Math.cos(ang) * rAnchor);
        sepal.rotation.set(0.42 + (rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.08, 'YXZ');
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    // 4. Front-Right Split Pith Window & Faceted Glowing Ruby Arils (Signature Pomegranate Detail)
    const cavityAz = 0.28;
    const cavityU = 0.54;
    const cavityY = L.baseH * 0.72 + cavityU * L.bodyH;
    const cavityR = evalFruitR(cavityU);
    const cavityGroup = K.makeGroup('pomegranate_front_cavity');
    cavityGroup.position.set(Math.sin(cavityAz) * (cavityR - 0.008 * S), cavityY, Math.cos(cavityAz) * (cavityR - 0.008 * S));
    cavityGroup.rotation.set(-0.08, cavityAz, 0.10, 'YXZ');
    animGroup.add(cavityGroup);

    const rimLoop = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const rx = 0.068 * S * (1 + 0.09 * Math.sin(a * 3));
        const ry = 0.058 * S * (1 + 0.08 * Math.cos(a * 2));
        rimLoop.push([Math.cos(a) * rx, Math.sin(a) * ry, -0.010 * S * (Math.cos(a) * Math.cos(a))]);
    }
    const pithRimGeo = makeTaperedTube(rimLoop, 0.013 * S, 24, 8, { closed: true, profile: 'round' });
    cavityGroup.add(markNamedPart(makeMesh('pomegranate_pith_rim', pithRimGeo, matPith)));
    pithRimGeo.dispose();

    const bedGeo = new THREE.SphereGeometry(0.056 * S, 14, 10);
    bedGeo.scale(1.12, 0.96, 0.36);
    const bedMesh = makeMesh('pomegranate_seed_bed', bedGeo, matSeedBed);
    bedMesh.position.set(0, 0, -0.008 * S);
    cavityGroup.add(bedMesh);
    bedGeo.dispose();

    const arilGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0185 * S, 1)));
    const arilOffsets = [
        [0.000, 0.002, 0.012, 1.06],
        [-0.025, 0.016, 0.008, 0.96],
        [0.024, 0.015, 0.008, 0.98],
        [-0.028, -0.014, 0.007, 0.92],
        [0.026, -0.013, 0.007, 0.94],
        [0.001, 0.029, 0.006, 0.88],
        [-0.002, -0.027, 0.006, 0.90],
        [-0.044, 0.001, 0.002, 0.82],
        [0.043, 0.002, 0.002, 0.84],
        [-0.014, 0.004, 0.011, 0.86],
        [0.015, -0.004, 0.011, 0.88]
    ];
    for (let i = 0; i < arilOffsets.length; i++) {
        const [ax, ay, az, sc] = arilOffsets[i];
        const aril = makeMesh(`pomegranate_aril_${i + 1}`, arilGeo, matAril);
        aril.position.set(ax * S, ay * S, az * S);
        aril.scale.set(sc * 0.95, sc * 1.12, sc * 0.88);
        aril.rotation.set((rand() - 0.5) * 0.7, (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.7);
        cavityGroup.add(aril);
    }

    // 5. Back-3/4 Secondary Split Seam (Ensures rich back-view storytelling)
    const backAz = Math.PI + 0.58;
    const backU = 0.46;
    const backY = L.baseH * 0.72 + backU * L.bodyH;
    const backR = evalFruitR(backU);
    const backGroup = K.makeGroup('pomegranate_back_split');
    backGroup.position.set(Math.sin(backAz) * (backR - 0.007 * S), backY, Math.cos(backAz) * (backR - 0.007 * S));
    backGroup.rotation.set(0.06, backAz, -0.22, 'YXZ');
    animGroup.add(backGroup);

    const backSeamLoop = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        backSeamLoop.push([Math.cos(a) * 0.036 * S, Math.sin(a) * 0.022 * S, -0.005 * S * (Math.cos(a) * Math.cos(a))]);
    }
    const backSeamGeo = makeTaperedTube(backSeamLoop, 0.0085 * S, 16, 6, { closed: true });
    backGroup.add(makeMesh('pomegranate_back_pith_seam', backSeamGeo, matPith));
    backSeamGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const arilBack = makeMesh(`pomegranate_back_aril_${i + 1}`, arilGeo, matAril);
        arilBack.position.set((i - 1) * 0.017 * S, ((i % 2) - 0.3) * 0.006 * S, 0.006 * S);
        arilBack.scale.setScalar(0.76);
        arilBack.rotation.set(0.4 * i, 0.6 * i, 0.2);
        backGroup.add(arilBack);
    }
    arilGeo.dispose();

    // 6. Front-Left Gilded Vitality Medallion & Circular Crest Decal
    const medAz = -0.68;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rMedallion, -0.006 * S],
        [L.rMedallion * 1.04, 0.002 * S],
        [L.rMedallion * 0.94, 0.007 * S],
        [0, 0.007 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('pomegranate_crest_medallion', medGeo, matBrass));
    medMesh.position.set(
        Math.sin(medAz) * (L.rBase * 1.03),
        L.baseH * 0.86,
        Math.cos(medAz) * (L.rBase * 1.03)
    );
    medMesh.rotation.set(-0.18, medAz, 0, 'YXZ');
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal(
        'pomegranate_crest_decal',
        medMesh,
        matDecal,
        [L.rMedallion * 1.72, L.rMedallion * 1.72],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' }
    );

    // 7. Crown Power Core Crystal (`core_pivot` Standard Energy Core Node)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 22,
            spinAxis: 'y',
            bobAmpMeters: 0.008 * S,
            bobHz: 1.1
        }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    coreGeo.scale(0.88, 1.38, 0.88);
    const coreMesh = markNamedPart(makeMesh('pomegranate_core_crystal', coreGeo, matAril));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // 8. Optional Curved Woody Stem & Fresh Botanical Leaves (`hasStemLeaves`)
    if (hasStemLeaves) {
        const stemPts = [
            [-0.018 * S, L.crownBaseY + 0.004 * S, -0.022 * S],
            [-0.042 * S, L.crownBaseY + 0.045 * S, -0.044 * S],
            [-0.072 * S, L.crownBaseY + 0.074 * S, -0.056 * S],
            [-0.095 * S, L.crownBaseY + 0.082 * S, -0.052 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.011 * S, 0.009 * S, 0.0075 * S, 0.006 * S], 10, 7);
        animGroup.add(markNamedPart(makeMesh('pomegranate_wood_stem', stemGeo, matWood)));
        stemGeo.dispose();

        const leafPts = [
            [0, 0],
            [0.026 * S, 0.018 * S],
            [0.032 * S, 0.056 * S],
            [0.018 * S, 0.092 * S],
            [0, 0.118 * S],
            [-0.018 * S, 0.092 * S],
            [-0.032 * S, 0.056 * S],
            [-0.026 * S, 0.018 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.007 * S, 0.0025 * S, { bevelSegments: 2, cornerRadius: 0.004 * S });
        const leafSpecs = [
            { name: 'pomegranate_leaf_primary', pos: [-0.048 * S, L.crownBaseY + 0.054 * S, -0.042 * S], rot: [-0.95, -0.82, 0.48], sc: 1.0 },
            { name: 'pomegranate_leaf_secondary', pos: [-0.068 * S, L.crownBaseY + 0.068 * S, -0.052 * S], rot: [-1.18, 1.95, -0.35], sc: 0.78 }
        ];
        for (const lf of leafSpecs) {
            const leafMesh = markNamedPart(makeMesh(lf.name, leafGeo, matLeaf));
            leafMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            leafMesh.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2], 'YXZ');
            leafMesh.scale.setScalar(lf.sc);
            animGroup.add(leafMesh);
        }
        leafGeo.dispose();
    }

    // 9. Optional Orbiting Power Aura Halo (`hasAuraHalo`, strictly cleared >= maxBodyOuterR + 0.025*S)
    if (hasAuraHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, -0.16] });

        const haloPts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const haloGeo = makeTaperedTube(haloPts, L.rRingTube, 32, 8, { closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
        const haloMesh = markNamedPart(makeMesh('pomegranate_aura_ring', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pearl = makeMesh(`pomegranate_aura_pearl_${i + 1}`, pearlGeo, matAril, false);
            pearl.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            pearl.rotation.set(0.3, a, 0.2);
            pearl.userData.allowFloat = true;
            ring1Offset.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bodyMesh, { name: 'col_pomegranate_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}