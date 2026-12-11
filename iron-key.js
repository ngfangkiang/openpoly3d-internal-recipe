// Asset: iron_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized wrought-iron dungeon key pickup with interchangeable bow silhouette,
// warded teeth, luminous bow medallion core_pivot, and optional wax-sealed room tag.

export const meta = {
    id: 'iron_key',
    name: 'Iron Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.26,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'unlock_key'],
    sceneTags: ['key', 'iron', 'dungeon', 'loot', 'pickup', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'tarnished_brass', 'arcane_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowStyle: { type: 'select', group: 'structure', default: 'trefoil', options: ['trefoil', 'ring', 'diamond'] },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasKeyTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Dungeon Key',
            values: { finish: 'forged_iron', accentColor: '', bowStyle: 'trefoil', shaftLength: 1.0, hasKeyTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cellar Ring Key',
            values: { finish: 'forged_iron', accentColor: '', bowStyle: 'ring', shaftLength: 0.80, hasKeyTag: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Master Vault Key',
            values: { finish: 'tarnished_brass', accentColor: '', bowStyle: 'trefoil', shaftLength: 1.22, hasKeyTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Arcane Warden Key',
            values: { finish: 'arcane_steel', accentColor: '#00E5FF', bowStyle: 'diamond', shaftLength: 1.05, hasKeyTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Diamond Key',
            values: { finish: 'tarnished_brass', accentColor: '#FF9E2C', bowStyle: 'diamond', shaftLength: 0.90, hasKeyTag: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['iron_padlock', 'dungeon_treasure_chest', 'golden_skeleton_key', 'cell_door_lockplate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'tarnished_brass', 'arcane_steel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowStyle = pick(options.bowStyle, ['trefoil', 'ring', 'diamond'], 'trefoil');
    const shaftLength = clamp(options.shaftLength, 0.80, 1.25, 1.0);
    const hasKeyTag = options.hasKeyTag !== undefined ? Boolean(options.hasKeyTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, bowStyle, shaftLength, hasKeyTag, nightMode, scale: S });

    const rarityMap = { forged_iron: 'common', tarnished_brass: 'rare', arcane_steel: 'epic' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'common'
    });

    const PALETTES = {
        forged_iron: {
            iron: '#3E4650',
            trim: '#D4A24C',
            leather: '#5A3A22',
            tag: '#C9A878',
            wax: '#B8293D',
            gem: '#FF9E2C'
        },
        tarnished_brass: {
            iron: '#9E7838',
            trim: '#E2BA64',
            leather: '#4E2E1A',
            tag: '#D4BA8E',
            wax: '#9E2235',
            gem: '#FF3B6B'
        },
        arcane_steel: {
            iron: '#4C5A6E',
            trim: '#B8C4D0',
            leather: '#363C4A',
            tag: '#B8C2CC',
            wax: '#2F6FD6',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        shaftLength,
        midY: 0.030 * S,
        bowThick: 0.044 * S,
        bowBevel: 0.006 * S,
        rBow: 0.088 * S,
        bowZ: -0.145 * S,
        shoulderZ: -0.064 * S,
        shaftLen: 0.255 * S * shaftLength,
        rShaft: 0.017 * S,
        rCollar: 0.030 * S,
        bitW: 0.092 * S,
        bitLen: 0.096 * S,
        bitThick: 0.018 * S,
        rGem: 0.018 * S,
        rRivet: 0.008 * S,
        rJump: 0.022 * S
    });
    const tipZ = L.shoulderZ + L.shaftLen;
    const bitCenterZ = tipZ - 0.064 * S;
    const bowRearZ = L.bowZ - L.rBow;
    const medallionZ = L.bowZ + L.rBow * 0.68;

    const matIron = makeMat('mat_key_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.48,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_key_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_key_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matTag = makeMat('mat_key_tag', 'wood_natural', {
        color: pal.tag,
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'wood'
    });
    const matWax = makeMat('mat_key_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.20,
        metalness: 0.04
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_key_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = '#4A2E19';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#C9A878';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E19';
        ctx.fillRect(w * 0.5 - 8, h * 0.42, 16, 32);

        ctx.fillStyle = '#3B2414';
        ctx.font = 'bold 44px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-07', w * 0.5, h * 0.74, w - 76);
    }, { size: 256, roughness: 0.80, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_tag) matByName.mat_key_tag.color.set(p.tag);
        if (matByName.mat_key_wax) matByName.mat_key_wax.color.set(p.wax);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.28);
            setNightEmissive(matByName.mat_key_gem, g, 1.55);
        }
    });

    // ---- 1. Sculpted Bow (Key Head) ----
    const outerPts = [];
    const innerPts = [];
    if (bowStyle === 'diamond') {
        const rx = L.rBow * 1.08;
        const rz = L.rBow * 1.02;
        outerPts.push([0, -rz], [rx, 0], [0, rz], [-rx, 0]);
        const irx = L.rBow * 0.54;
        const irz = L.rBow * 0.50;
        innerPts.push([0, -irz], [irx, 0], [0, irz], [-irx, 0]);
    } else {
        const segs = 16;
        const rx = bowStyle === 'trefoil' ? L.rBow * 1.04 : L.rBow * 0.96;
        const rz = L.rBow * 0.96;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            outerPts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
            innerPts.push([Math.cos(a) * rx * 0.54, Math.sin(a) * rz * 0.54]);
        }
    }

    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bowThick, L.bowBevel, {
        axis: 'y',
        cornerRadius: bowStyle === 'diamond' ? 0.012 * S : 0.004 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        holes: [innerPts]
    }));
    const bowMesh = markNamedPart(makeMesh('key_bow_frame', bowGeo, matIron));
    bowMesh.position.set(0, L.midY, L.bowZ);
    animGroup.add(bowMesh);
    bowGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = bowStyle === 'diamond'
        ? [[0, bowRearZ + 0.012 * S], [L.rBow * 0.84, L.bowZ], [-L.rBow * 0.84, L.bowZ], [0, L.bowZ + L.rBow * 0.82]]
        : [
            [L.rBow * 0.58, L.bowZ - L.rBow * 0.54],
            [-L.rBow * 0.58, L.bowZ - L.rBow * 0.54],
            [L.rBow * 0.60, L.bowZ + L.rBow * 0.52],
            [-L.rBow * 0.60, L.bowZ + L.rBow * 0.52]
        ];
    for (const [idx, [rx, rz]] of rivetCoords.entries()) {
        const rvTop = makeMesh(`key_bow_rivet_${idx + 1}`, rivetGeo, matTrim);
        rvTop.position.set(rx, L.midY + L.bowThick * 0.5 + 0.004 * S, rz);
        rvTop.scale.set(1.0, 0.55, 1.0);
        animGroup.add(rvTop);
    }
    rivetGeo.dispose();

    if (bowStyle === 'trefoil') {
        const lobeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.044 * S, -0.010 * S],
            [0.044 * S, 0.010 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
        ], 14));
        const lobePositions = [
            [0, bowRearZ - 0.014 * S],
            [L.rBow * 0.86, L.bowZ - L.rBow * 0.24],
            [-L.rBow * 0.86, L.bowZ - L.rBow * 0.24]
        ];
        for (const [idx, [lx, lz]] of lobePositions.entries()) {
            const lobe = makeMesh(`key_bow_lobe_${idx + 1}`, lobeGeo, matIron);
            lobe.position.set(lx, L.midY, lz);
            animGroup.add(lobe);
        }
        lobeGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]
        ], 12));
        for (const [idx, [lx, lz]] of lobePositions.entries()) {
            const cap = makeMesh(`key_bow_lobe_cap_${idx + 1}`, capGeo, matTrim);
            cap.position.set(lx, L.midY + 0.020 * S, lz);
            animGroup.add(cap);
        }
        capGeo.dispose();
    } else if (bowStyle === 'diamond') {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.011 * S, 0.022 * S], [0.003 * S, 0.032 * S], [0, 0.034 * S]
        ], 8));
        const spikes = [
            [0, bowRearZ + 0.004 * S, -Math.PI * 0.5, 0],
            [L.rBow * 1.02, L.bowZ, 0, -Math.PI * 0.5],
            [-L.rBow * 1.02, L.bowZ, 0, Math.PI * 0.5]
        ];
        for (const [idx, [sx, sz, rotX, rotZ]] of spikes.entries()) {
            const sp = makeMesh(`key_bow_finial_${idx + 1}`, spikeGeo, matTrim);
            sp.position.set(sx, L.midY, sz);
            sp.rotation.set(rotX, 0, rotZ);
            animGroup.add(sp);
        }
        spikeGeo.dispose();
    } else {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bowThick + 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.3));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const strap = makeMesh(`key_bow_strap_${side}`, strapGeo, matTrim);
            strap.position.set(sgn * L.rBow * 0.74, L.midY, L.bowZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    // ---- 2. Central Medallion & Energy Core Pivot ----
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [0.024 * S, -0.028 * S], [0.030 * S, -0.018 * S],
        [0.030 * S, 0.018 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 14));
    const bezelMesh = markNamedPart(makeMesh('key_bow_medallion_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.midY, medallionZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.midY + 0.028 * S, medallionZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(1.0, 0.65, 1.0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    const gemMesh = markNamedPart(makeMesh('key_bow_core_gem', gemGeo, matGem, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 3. Turned Shoulder Collar, Fluted Shaft & Barrel Tip ----
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rCollar * 0.85, -0.016 * S], [L.rCollar, -0.004 * S],
        [L.rCollar, 0.014 * S], [L.rShaft * 1.38, 0.026 * S], [L.rShaft * 1.12, 0.042 * S],
        [0, 0.042 * S]
    ], 16));
    const shoulderMesh = markNamedPart(makeMesh('key_shoulder_collar', shoulderGeo, matIron));
    shoulderMesh.position.set(0, L.midY, L.shoulderZ);
    shoulderMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const shoulderBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.94, 0.0], [L.rCollar * 1.12, 0.003 * S],
        [L.rCollar * 1.12, 0.013 * S], [L.rCollar * 0.94, 0.016 * S]
    ], 16));
    const shoulderBand = makeMesh('key_shoulder_band', shoulderBandGeo, matTrim);
    shoulderBand.position.set(0, L.midY, L.shoulderZ);
    shoulderBand.rotation.x = Math.PI * 0.5;
    animGroup.add(shoulderBand);
    shoulderBandGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.06, 0], [L.rShaft, L.shaftLen * 0.35],
        [L.rShaft * 0.96, L.shaftLen * 0.82], [L.rShaft * 1.08, L.shaftLen * 0.94],
        [L.rShaft * 0.88, L.shaftLen], [0, L.shaftLen]
    ], 16));
    const shaftMesh = markNamedPart(makeMesh('key_shaft_main', shaftGeo, matIron));
    shaftMesh.position.set(0, L.midY, L.shoulderZ);
    shaftMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const fluteLen = L.shaftLen * 0.52;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.008 * S, fluteLen, 0.003 * S, 1, 2.2));
    for (const [side, sgn] of [['top', 1], ['bot', -1]]) {
        const flute = makeMesh(`key_shaft_flute_${side}`, fluteGeo, matTrim);
        flute.position.set(0, L.midY + sgn * (L.rShaft - 0.001 * S), L.shoulderZ + L.shaftLen * 0.38);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShaft * 0.92, -0.009 * S], [L.rShaft * 1.34, -0.005 * S],
        [L.rShaft * 1.34, 0.005 * S], [L.rShaft * 0.92, 0.009 * S]
    ], 14));
    const midRing = makeMesh('key_mid_ring', midRingGeo, matTrim);
    midRing.position.set(0, L.midY, L.shoulderZ + L.shaftLen * 0.52);
    midRing.rotation.x = Math.PI * 0.5;
    animGroup.add(midRing);
    midRingGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rShaft * 1.14, -0.008 * S], [L.rShaft * 1.14, 0.006 * S],
        [L.rShaft * 0.72, 0.020 * S], [0, 0.022 * S]
    ], 14));
    const tipCap = markNamedPart(makeMesh('key_tip_cap', tipCapGeo, matTrim));
    tipCap.position.set(0, L.midY, tipZ);
    tipCap.rotation.x = Math.PI * 0.5;
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    // ---- 4. Warded Bit (Key Teeth) & Asymmetric Counter-Spur ----
    const halfBitLen = L.bitLen * 0.5;
    const bitPts = [
        [0.002 * S, -halfBitLen],
        [L.bitW * 0.86, -halfBitLen],
        [L.bitW * 0.86, -halfBitLen * 0.42],
        [L.bitW * 0.56, -halfBitLen * 0.42],
        [L.bitW * 0.56, halfBitLen * 0.42],
        [L.bitW * 0.86, halfBitLen * 0.42],
        [L.bitW * 0.86, halfBitLen],
        [0.002 * S, halfBitLen]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThick, 0.004 * S, {
        axis: 'y',
        cornerRadius: 0.003 * S,
        cornerSegments: 1,
        bevelSegments: 2
    }));
    const bitMesh = markNamedPart(makeMesh('key_bit_web', bitGeo, matIron));
    bitMesh.position.set(0, L.midY, bitCenterZ);
    animGroup.add(bitMesh);
    bitGeo.dispose();

    const bitCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rShaft * 2.15, L.bitLen * 1.06, 0.004 * S, 1, 2.2));
    const bitCollar = makeMesh('key_bit_collar', bitCollarGeo, matIron);
    bitCollar.position.set(0.008 * S, L.midY, bitCenterZ);
    animGroup.add(bitCollar);
    bitCollarGeo.dispose();

    const toothSpecs = [
        { name: 'key_bit_tooth_1', x: L.bitW * 0.88, z: bitCenterZ - halfBitLen * 0.72, w: 0.026 * S, d: 0.024 * S },
        { name: 'key_bit_tooth_2', x: L.bitW * 0.64, z: bitCenterZ, w: 0.032 * S, d: 0.022 * S },
        { name: 'key_bit_tooth_3', x: L.bitW * 0.88, z: bitCenterZ + halfBitLen * 0.72, w: 0.026 * S, d: 0.024 * S }
    ];
    for (const t of toothSpecs) {
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(t.w, L.bitThick + 0.006 * S, t.d, 0.004 * S, 1, 2.3));
        const tooth = makeMesh(t.name, tGeo, matTrim);
        tooth.position.set(t.x, L.midY, t.z);
        animGroup.add(tooth);
        tGeo.dispose();
    }

    const bitRivetGeo = new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6);
    for (const [idx, rz] of [bitCenterZ - halfBitLen * 0.64, bitCenterZ + halfBitLen * 0.64].entries()) {
        const br = makeMesh(`key_bit_rivet_${idx + 1}`, bitRivetGeo, matTrim);
        br.position.set(L.bitW * 0.36, L.midY + L.bitThick * 0.5 + 0.004 * S, rz);
        br.scale.set(1.0, 0.55, 1.0);
        animGroup.add(br);
    }
    bitRivetGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.3));
    const counterSpur = makeMesh('key_counter_spur', spurGeo, matTrim);
    counterSpur.position.set(-L.rShaft - 0.008 * S, L.midY, bitCenterZ - halfBitLen * 0.25);
    animGroup.add(counterSpur);
    spurGeo.dispose();

    // ---- 5. Optional Brass Jump Ring, Leather Strap & Wax-Sealed Room Tag ----
    if (hasKeyTag) {
        const tagGroup = makeGroup('key_tag_assembly');
        animGroup.add(tagGroup);

        const ringPts = [];
        const ringSegs = 14;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([
                Math.cos(a) * L.rJump,
                L.midY + Math.sin(a) * L.rJump * 0.42,
                bowRearZ - 0.012 * S + Math.sin(a) * L.rJump * 0.90
            ]);
        }
        const jumpGeo = makeTaperedTube(ringPts, 0.0055 * S, 16, 8, { closed: true });
        tagGroup.add(markNamedPart(makeMesh('key_jump_ring', jumpGeo, matTrim)));
        jumpGeo.dispose();

        const tagX = 0.042 * S;
        const tagZ = bowRearZ - 0.102 * S;
        const strapPts = [
            [0, L.midY, bowRearZ - 0.028 * S],
            [0.014 * S, L.midY * 0.72, bowRearZ - 0.046 * S],
            [0.028 * S, 0.014 * S, bowRearZ - 0.062 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
        tagGroup.add(makeMesh('key_leather_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.098 * S, 0.005 * S, 2, 2.3));
        const tagPlate = markNamedPart(makeMesh('key_tag_plate', tagPlateGeo, matTag));
        tagPlate.position.set(tagX, 0.008 * S, tagZ);
        tagPlate.rotation.y = -0.24;
        tagGroup.add(tagPlate);
        tagPlateGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.005 * S, 0], [0.012 * S, 0], [0.012 * S, 0.020 * S], [0.005 * S, 0.020 * S]
        ], 12));
        const grommet = makeMesh('key_tag_grommet', grommetGeo, matTrim);
        grommet.position.set(tagX - 0.010 * S, 0.0, tagZ + 0.036 * S);
        tagGroup.add(grommet);
        grommetGeo.dispose();

        const waxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.015 * S, 0.005 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]
        ], 12));
        const waxSeal = markNamedPart(makeMesh('key_wax_seal', waxGeo, matWax));
        waxSeal.position.set(0.014 * S, L.midY * 0.72 + 0.002 * S, bowRearZ - 0.046 * S);
        tagGroup.add(waxSeal);
        waxGeo.dispose();

        mountSurfaceDecal('key_tag_decal', tagPlate, matTagDecal, [0.054 * S, 0.072 * S], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            offsetUV: [0, 0.006 * S]
        });
    }

    addSocket('pickup_center', animGroup, [0, L.midY, L.shoulderZ + L.shaftLen * 0.28], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_iron_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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