// Asset: crossbow_quarrels_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'crossbow_quarrels_bundle',
    name: 'Crossbow Quarrels Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_refill', 'bundled_quarrels'],
    sceneTags: ['ammo', 'crossbow', 'quarrel', 'bolt', 'bundle', 'loot', 'pickup', 'medieval', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boltLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.64, step: 0.04 },
        boltCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 7, step: 2 },
        hasSupplyTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Siege Quarrel Bundle', values: { rarity: 'epic', accentColor: '', boltLength: 0.54, boltCount: 7, hasSupplyTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout 5-Bolt Pack', values: { rarity: 'common', accentColor: '', boltLength: 0.44, boltCount: 5, hasSupplyTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Masterwork Heavy Bundle', values: { rarity: 'legendary', accentColor: '', boltLength: 0.64, boltCount: 7, hasSupplyTag: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember-Rune Quarrels', values: { rarity: 'epic', accentColor: '#FF9E2C', boltLength: 0.56, boltCount: 7, hasSupplyTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost-Vane Ranger Pack', values: { rarity: 'rare', accentColor: '#00E5FF', boltLength: 0.50, boltCount: 5, hasSupplyTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_siege_crossbow', 'leather_bolt_quiver', 'ironbound_ammo_crate', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boltLength = clamp(options.boltLength, 0.44, 0.64, 0.54);
    const rawCount = clampInt(options.boltCount, 5, 7, 7);
    const boltCount = rawCount >= 6 ? 7 : 5;
    const hasSupplyTag = options.hasSupplyTag !== undefined ? Boolean(options.hasSupplyTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, boltLength, boltCount, hasSupplyTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { steel: '#9AA5B1', brass: '#A68856', wood: '#8B5E38', leather: '#5A3A22', vane: '#D9CDB8', wax: '#A83232', glow: '#FF9E2C' },
        rare: { steel: '#B8C4D0', brass: '#C49A52', wood: '#7E532F', leather: '#4D3220', vane: '#2F6FD6', wax: '#C93B4B', glow: '#00E5FF' },
        epic: { steel: '#CDD7E2', brass: '#D4A24C', wood: '#6E4726', leather: '#4A2E1C', vane: '#C93B4B', wax: '#B82838', glow: '#FF9E2C' },
        legendary: { steel: '#E2EBF2', brass: '#E6B84C', wood: '#5A3820', leather: '#3B2318', vane: '#3B8C5A', wax: '#D4A24C', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShaft = 0.0155 * S;
    const pitch = rShaft * 2.38;
    const baseFootH = 0.016 * S;
    const yRow0 = baseFootH + rShaft + 0.008 * S;
    const yRow1 = yRow0 + pitch * 0.866;
    const yRow2 = yRow0 + pitch * 1.732;
    const bundleCenterY = boltCount === 7 ? yRow1 : (yRow0 + pitch * 0.44);
    const rBundle = boltCount === 7 ? (pitch + rShaft + 0.006 * S) : (pitch * 1.02 + rShaft + 0.006 * S);

    const L = strictLayout({
        S,
        len: boltLength * S,
        halfL: boltLength * 0.5 * S,
        rShaft,
        rCollar: rShaft * 1.38,
        headLen: 0.115 * S,
        collarLen: 0.038 * S,
        vaneLen: 0.105 * S,
        pitch,
        baseFootH,
        yRow0,
        yRow1,
        yRow2,
        bundleCenterY,
        rBundle,
        strapOffsetZ: boltLength * 0.21 * S,
        strapWidth: 0.036 * S,
        strapThick: 0.010 * S,
        tagW: 0.058 * S,
        tagH: 0.076 * S,
        tagD: 0.009 * S,
        rWax: 0.015 * S,
        rRivet: 0.0055 * S
    });

    const matSteel = makeMat('mat_quarrel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_quarrel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_quarrel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_quarrel_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matVane = makeMat('mat_quarrel_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_quarrel_parchment', 'primary_surface', {
        color: '#EADAC0', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_quarrel_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_quarrel_rune', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quarrel_steel) matByName.mat_quarrel_steel.color.set(p.steel);
        if (matByName.mat_quarrel_brass) matByName.mat_quarrel_brass.color.set(p.brass);
        if (matByName.mat_quarrel_wood) matByName.mat_quarrel_wood.color.set(p.wood);
        if (matByName.mat_quarrel_leather) matByName.mat_quarrel_leather.color.set(p.leather);
        if (matByName.mat_quarrel_vane) matByName.mat_quarrel_vane.color.set(p.vane);
        if (matByName.mat_quarrel_wax) matByName.mat_quarrel_wax.color.set(p.wax);
        if (matByName.mat_quarrel_rune) {
            matByName.mat_quarrel_rune.color.set(g);
            setDayEmissive(matByName.mat_quarrel_rune, g, 0.22);
            setNightEmissive(matByName.mat_quarrel_rune, g, 1.45);
        }
    });

    const boltSlots = boltCount === 7
        ? [
            { x: 0, y: L.yRow1, dz: 0.010 * S, roll: 0.0, hero: true },
            { x: -L.pitch * 0.5, y: L.yRow0, dz: -0.005 * S, roll: -0.05, hero: false },
            { x: L.pitch * 0.5, y: L.yRow0, dz: 0.004 * S, roll: 0.06, hero: false },
            { x: -L.pitch, y: L.yRow1, dz: -0.007 * S, roll: 0.04, hero: false },
            { x: L.pitch, y: L.yRow1, dz: 0.006 * S, roll: -0.04, hero: false },
            { x: -L.pitch * 0.5, y: L.yRow2, dz: 0.003 * S, roll: 0.05, hero: false },
            { x: L.pitch * 0.5, y: L.yRow2, dz: -0.004 * S, roll: -0.06, hero: false }
        ]
        : [
            { x: 0, y: L.yRow0, dz: 0.008 * S, roll: 0.0, hero: true },
            { x: -L.pitch, y: L.yRow0, dz: -0.005 * S, roll: 0.05, hero: false },
            { x: L.pitch, y: L.yRow0, dz: 0.004 * S, roll: -0.05, hero: false },
            { x: -L.pitch * 0.5, y: L.yRow1, dz: -0.004 * S, roll: -0.04, hero: false },
            { x: L.pitch * 0.5, y: L.yRow1, dz: 0.006 * S, roll: 0.04, hero: false }
        ];

    const shaftStartZ = -L.halfL + 0.025 * S;
    const shaftEndZ = L.halfL - L.headLen;

    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.90, shaftStartZ],
        [L.rShaft * 0.96, shaftStartZ + 0.05 * S],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.08, shaftEndZ],
        [0, shaftEndZ]
    ], 10);
    shaftGeo.rotateX(Math.PI * 0.5);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.98, 0],
        [L.rCollar * 1.06, L.collarLen * 0.35],
        [L.rCollar, L.collarLen * 0.78],
        [L.rShaft * 1.12, L.collarLen],
        [0, L.collarLen]
    ], 10));
    collarGeo.rotateX(Math.PI * 0.5);

    const headGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.036 * S, 0.046 * S, 0.024 * S, 0.36), 0.16);
    headGeo.rotateX(Math.PI * 0.5);

    const nockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [L.rShaft * 0.78, -0.020 * S],
        [L.rShaft * 1.12, -0.006 * S],
        [L.rShaft * 1.08, 0.012 * S],
        [0, 0.012 * S]
    ], 10));
    nockGeo.rotateX(Math.PI * 0.5);

    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.86, 0],
        [L.vaneLen, 0.026 * S],
        [L.vaneLen * 0.58, 0.032 * S],
        [L.vaneLen * 0.44, 0.021 * S],
        [L.vaneLen * 0.28, 0.028 * S],
        [0.012 * S, 0.012 * S]
    ], 0.0045 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.0025 * S }));

    for (let i = 0; i < boltSlots.length; i++) {
        const slot = boltSlots[i];
        const boltGroup = makeGroup(`quarrel_bolt_${i + 1}`);
        boltGroup.position.set(slot.x, slot.y, slot.dz);
        animGroup.add(boltGroup);

        const shaftMesh = makeMesh(`quarrel_shaft_${i + 1}`, shaftGeo, matWood);
        if (slot.hero) markNamedPart(shaftMesh);
        boltGroup.add(shaftMesh);

        const collarMesh = makeMesh(`quarrel_ferrule_${i + 1}`, collarGeo, matBrass);
        collarMesh.position.set(0, 0, shaftEndZ - L.collarLen * 0.55);
        boltGroup.add(collarMesh);

        const headMesh = makeMesh(`quarrel_broadhead_${i + 1}`, headGeo, matSteel);
        headMesh.position.set(0, 0, shaftEndZ - 0.004 * S);
        headMesh.rotation.z = slot.roll;
        if (slot.hero) markNamedPart(headMesh);
        boltGroup.add(headMesh);

        const nockMesh = makeMesh(`quarrel_nock_${i + 1}`, nockGeo, matBrass);
        nockMesh.position.set(0, 0, shaftStartZ);
        boltGroup.add(nockMesh);

        const outAng = (slot.x === 0 && Math.abs(slot.y - L.bundleCenterY) < 0.002)
            ? Math.PI * 0.5
            : Math.atan2(slot.y - L.bundleCenterY, slot.x);
        for (const [vi, dAng] of [[1, -0.58], [2, 0.58]]) {
            const ang = outAng + dAng;
            const vane = makeMesh(`quarrel_vane_${i + 1}_${vi}`, vaneGeo, matVane);
            vane.rotation.order = 'ZYX';
            vane.rotation.set(0.06, 0, ang);
            vane.position.set(Math.cos(ang) * L.rShaft * 0.82, Math.sin(ang) * L.rShaft * 0.82, shaftStartZ + 0.012 * S);
            boltGroup.add(vane);
        }
    }

    shaftGeo.dispose();
    collarGeo.dispose();
    headGeo.dispose();
    nockGeo.dispose();
    vaneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bundleCenterY, shaftEndZ - L.collarLen * 0.95], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const runeBandGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.04, 0],
        [L.rCollar * 1.12, 0.005 * S],
        [L.rCollar * 1.12, 0.019 * S],
        [L.rShaft * 1.04, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    runeBandGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('quarrel_hero_rune_band', runeBandGeo, matGlow, false)));
    runeBandGeo.dispose();

    const strapRx = L.pitch + L.rShaft + 0.006 * S;
    const strapRyTop = boltCount === 7 ? (L.yRow2 + L.rShaft + 0.006 * S - L.bundleCenterY) : (L.yRow1 + L.rShaft + 0.006 * S - L.bundleCenterY);
    const strapRyBot = L.bundleCenterY - (L.yRow0 - L.rShaft - 0.004 * S);
    const strapPts = [];
    const loopSegs = 24;
    for (let k = 0; k < loopSegs; k++) {
        const a = (k / loopSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const ry = sa >= 0 ? strapRyTop : strapRyBot;
        const superX = Math.sign(ca) * Math.pow(Math.abs(ca), 0.88) * strapRx;
        const superY = Math.sign(sa) * Math.pow(Math.abs(sa), 0.88) * ry;
        strapPts.push([superX, L.bundleCenterY + superY, 0]);
    }
    const strapGeo = makeTaperedTube(strapPts, L.strapWidth * 0.5, 28, 8, {
        profile: 'strap', aspect: L.strapThick / L.strapWidth, closed: true, normalHint: [0, 0, 1]
    });

    const bolsterW = L.pitch * (boltCount === 7 ? 1.55 : 2.15);
    const bolsterGeo = makeRoundedBox(bolsterW, L.baseFootH, L.strapWidth * 1.24, 0.004 * S, 2, 2.3);
    const buckleGeo = makeRecessedPanel(0.026 * S, 0.044 * S, 0.012 * S, 0.005 * S, 0.008 * S, 0.002 * S);
    const prongGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.2);
    const keeperGeo = makeRoundedBox(0.012 * S, 0.044 * S, 0.015 * S, 0.003 * S, 1, 2.3);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const buckleAng = 0.55;
    const buckleX = Math.cos(buckleAng) * (strapRx + 0.005 * S);
    const buckleY = L.bundleCenterY + Math.sin(buckleAng) * (strapRyTop + 0.005 * S);

    for (const [si, sz] of [[1, L.strapOffsetZ], [2, -L.strapOffsetZ]]) {
        const strap = markNamedPart(makeMesh(`bundle_cinch_strap_${si}`, strapGeo, matLeather));
        strap.position.set(0, 0, sz);
        animGroup.add(strap);

        const bolster = makeMesh(`bundle_base_bolster_${si}`, bolsterGeo, matLeather);
        bolster.position.set(0, L.baseFootH * 0.5, sz);
        animGroup.add(bolster);

        const buckle = markNamedPart(makeMesh(`bundle_brass_buckle_${si}`, buckleGeo, matBrass));
        buckle.position.set(buckleX, buckleY, sz);
        buckle.rotation.set(0, Math.PI * 0.5, buckleAng - Math.PI * 0.5);
        animGroup.add(buckle);

        const prong = makeMesh(`bundle_buckle_prong_${si}`, prongGeo, matBrass);
        prong.position.set(buckleX + 0.004 * S, buckleY + 0.002 * S, sz);
        prong.rotation.set(0, Math.PI * 0.5, buckleAng - Math.PI * 0.5);
        animGroup.add(prong);

        const keeper = makeMesh(`bundle_strap_keeper_${si}`, keeperGeo, matLeather);
        keeper.position.set(buckleX - 0.012 * S, buckleY + 0.016 * S, sz);
        keeper.rotation.set(0, 0, buckleAng - Math.PI * 0.5);
        animGroup.add(keeper);

        for (const [ri, rAng] of [[1, Math.PI - 0.55], [2, Math.PI * 0.5]]) {
            const rv = makeMesh(`bundle_strap_rivet_${si}_${ri}`, rivetGeo, matBrass);
            rv.position.set(
                Math.cos(rAng) * (strapRx + 0.003 * S),
                L.bundleCenterY + Math.sin(rAng) * (strapRyTop + 0.003 * S),
                sz
            );
            animGroup.add(rv);
        }
    }

    strapGeo.dispose();
    bolsterGeo.dispose();
    buckleGeo.dispose();
    prongGeo.dispose();
    keeperGeo.dispose();

    const handleTopY = L.bundleCenterY + strapRyTop;
    const handlePts = [
        [0, handleTopY - 0.003 * S, -L.strapOffsetZ],
        [0, handleTopY + 0.030 * S, -L.strapOffsetZ * 0.55],
        [0, handleTopY + 0.044 * S, 0],
        [0, handleTopY + 0.030 * S, L.strapOffsetZ * 0.55],
        [0, handleTopY - 0.003 * S, L.strapOffsetZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 18, 6, {
        profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('bundle_carry_handle', handleGeo, matLeather)));
    handleGeo.dispose();

    for (const [hi, hz] of [[1, -L.strapOffsetZ], [2, L.strapOffsetZ]]) {
        const hRivet = makeMesh(`bundle_handle_rivet_${hi}`, rivetGeo, matBrass);
        hRivet.position.set(0, handleTopY + 0.005 * S, hz);
        animGroup.add(hRivet);
    }
    rivetGeo.dispose();

    if (hasSupplyTag) {
        const tagAnchorX = strapRx + 0.014 * S;
        const tagCenterY = L.bundleCenterY - 0.008 * S;
        const tagCenterZ = L.strapOffsetZ + 0.034 * S;

        const cordPts = [
            [buckleX, buckleY - 0.004 * S, L.strapOffsetZ],
            [tagAnchorX + 0.006 * S, (buckleY + tagCenterY) * 0.5 + 0.018 * S, L.strapOffsetZ + 0.018 * S],
            [tagAnchorX, tagCenterY + L.tagH * 0.42, tagCenterZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('bundle_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGroup = makeGroup('bundle_supply_tag_group');
        tagGroup.position.set(tagAnchorX + L.tagD * 0.5, tagCenterY, tagCenterZ);
        tagGroup.rotation.set(0.06, Math.PI * 0.44, -0.10);
        animGroup.add(tagGroup);

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('bundle_supply_tag', tagGeo, matParchment));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        const tallyLabel = boltCount === 7 ? 'VII' : 'V';
        const matTagDecal = makeCanvasDecal('mat_quarrel_tag_decal', (ctx2d, w, h) => {
            ctx2d.strokeStyle = '#5A3A22';
            ctx2d.lineWidth = Math.max(4, w * 0.035);
            ctx2d.strokeRect(w * 0.09, h * 0.08, w * 0.82, h * 0.84);
            ctx2d.fillStyle = '#3B2318';
            ctx2d.font = `bold ${Math.round(h * 0.28)}px Georgia, serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(tallyLabel, w * 0.5, h * 0.36, w * 0.70);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, h * 0.62);
            ctx2d.lineTo(w * 0.72, h * 0.62);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.76, h * 0.62);
            ctx2d.lineTo(w * 0.64, h * 0.54);
            ctx2d.lineTo(w * 0.64, h * 0.70);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });
        mountSurfaceDecal('bundle_tag_ink_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tagGroup
        });

        const waxGeo = makeLatheProfile([
            [0, 0],
            [L.rWax * 1.05, 0],
            [L.rWax, 0.005 * S],
            [L.rWax * 0.72, 0.007 * S],
            [L.rWax * 0.58, 0.0045 * S],
            [0, 0.0045 * S]
        ], 12);
        waxGeo.rotateX(Math.PI * 0.5);
        const waxSeal = markNamedPart(makeMesh('bundle_wax_seal', waxGeo, matWax));
        waxSeal.position.set(L.tagW * 0.24, -L.tagH * 0.26, L.tagD * 0.44);
        tagGroup.add(waxSeal);
        waxGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 12);
        const eyelet = makeMesh('bundle_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(0, L.tagH * 0.37, L.tagD * 0.42);
        tagGroup.add(eyelet);
        eyeletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bundleCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_quarrels_bundle', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}