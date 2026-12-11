// Asset: carved_brass_crest_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
export const meta = {
    id: 'carved_brass_crest_key',
    name: 'Carved Brass Crest Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_key', 'quest_item'],
    sceneTags: ['key', 'brass', 'crest', 'loot', 'pickup', 'dungeon', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'gilded_royal', 'obsidian_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.64, step: 0.04 },
        hasCrestScrolls: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Crest Key', values: { finish: 'antique_brass', accentColor: '', keyHeight: 0.52, hasCrestScrolls: true, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Vault Key', values: { finish: 'antique_brass', accentColor: '', keyHeight: 0.36, hasCrestScrolls: false, hasTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign Key', values: { finish: 'gilded_royal', accentColor: '', keyHeight: 0.64, hasCrestScrolls: true, hasTassel: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Runic Obsidian Key', values: { finish: 'obsidian_gilt', accentColor: '#00E5FF', keyHeight: 0.52, hasCrestScrolls: true, hasTassel: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tasseled Signet Key', values: { finish: 'gilded_royal', accentColor: '#FF3B6B', keyHeight: 0.48, hasCrestScrolls: false, hasTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gilded_vault_padlock', 'royal_wax_seal_stamp', 'ornate_dungeon_chest', 'embossed_crest_keyring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeSkinnedTube, registerJoint,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_brass', 'gilded_royal', 'obsidian_gilt'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyHeight = clamp(options.keyHeight, 0.36, 0.64, 0.52);
    const hasCrestScrolls = options.hasCrestScrolls !== undefined ? Boolean(options.hasCrestScrolls) : true;
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, keyHeight, hasCrestScrolls, hasTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_royal' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        antique_brass: { brass: '#D4A24C', bronze: '#7A542E', velvet: '#9E2B3B', gem: '#FF9E2C', crestBg: '#3D1E26' },
        gilded_royal: { brass: '#E6B952', bronze: '#8F6332', velvet: '#2F5FA8', gem: '#38BDF8', crestBg: '#1D2F54' },
        obsidian_gilt: { brass: '#C49A45', bronze: '#3A414A', velvet: '#4A2B5E', gem: '#00E5FF', crestBg: '#232830' }
    };
    const pal = PALETTES[finish] || PALETTES.antique_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const totalH = keyHeight * S;
    const shaftTopY = totalH * 0.56;
    const rBow = clamp(totalH * 0.185, 0.068 * S, 0.118 * S, 0.095 * S);
    const bowCenterY = shaftTopY + rBow * 0.88;
    const bowTopY = bowCenterY + rBow;
    const bitBotY = 0.038 * S;
    const bitTopY = Math.max(bitBotY + 0.078 * S, totalH * 0.27);

    const L = strictLayout({
        S,
        totalH,
        rFoot: 0.028 * S,
        rShaft: 0.019 * S,
        rCollar: 0.036 * S,
        shaftTopY,
        collarY: shaftTopY,
        midRingY: totalH * 0.36,
        rBow,
        rMedallion: rBow * 0.68,
        bowThick: 0.030 * S,
        bowCenterY,
        bowTopY,
        bitBotY,
        bitTopY,
        bitH: bitTopY - bitBotY,
        bitLen: 0.116 * S,
        bitThick: 0.020 * S,
        crownGemY: bowTopY + 0.034 * S,
        hasCrestScrolls,
        hasTassel
    });

    const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBronze = makeMat('mat_key_bronze', 'secondary_trim', {
        color: pal.bronze,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_key_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_key_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: gemHex,
            transparentBg: false
        });
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.16, cy + h * 0.06);
        ctx.lineTo(cx - w * 0.20, cy - h * 0.12);
        ctx.lineTo(cx - w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.16, cy + h * 0.06);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.16, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.38,
        metalness: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_bronze) matByName.mat_key_bronze.color.set(p.bronze);
        if (matByName.mat_key_velvet) matByName.mat_key_velvet.color.set(p.velvet);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.25);
            setNightEmissive(matByName.mat_key_gem, g, 1.45);
        }
    });

    // 1. Primary Turned Brass Barrel Shaft & Ground-Contact Finial Foot
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.04, 0.012 * S],
        [L.rFoot * 0.84, 0.026 * S],
        [L.rShaft, 0.036 * S],
        [L.rShaft, L.midRingY - 0.022 * S],
        [L.rShaft * 1.24, L.midRingY - 0.010 * S],
        [L.rShaft * 1.24, L.midRingY + 0.010 * S],
        [L.rShaft, L.midRingY + 0.022 * S],
        [L.rShaft * 1.06, L.shaftTopY - 0.020 * S],
        [L.rShaft * 1.28, L.shaftTopY + 0.016 * S],
        [0, L.shaftTopY + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('key_shaft_barrel', shaftGeo, matBrass)));
    shaftGeo.dispose();

    // 2. Sculpted Neck Collar & Mid-Shaft Grip Band
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.022 * S],
        [L.rCollar * 0.88, L.collarY - 0.022 * S],
        [L.rCollar, L.collarY - 0.010 * S],
        [L.rCollar, L.collarY + 0.012 * S],
        [L.rCollar * 0.84, L.collarY + 0.024 * S],
        [0, L.collarY + 0.024 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_neck_collar', collarGeo, matBronze)));
    collarGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.midRingY - 0.012 * S],
        [L.rShaft * 1.38, L.midRingY - 0.010 * S],
        [L.rShaft * 1.44, L.midRingY],
        [L.rShaft * 1.38, L.midRingY + 0.010 * S],
        [0, L.midRingY + 0.012 * S]
    ], 14));
    animGroup.add(makeMesh('key_mid_band', midBandGeo, matBronze));
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`key_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rCollar * 0.96, L.collarY + 0.001 * S, Math.sin(a) * L.rCollar * 0.96);
        animGroup.add(stud);
    }

    const fluteH = Math.max(0.04 * S, (L.collarY - L.midRingY) - 0.048 * S);
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, fluteH, 0.009 * S, 0.003 * S, 2, 2.3));
    const fluteY = (L.midRingY + L.collarY) * 0.5;
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const flute = makeMesh(`key_shaft_flute_${i + 1}`, fluteGeo, matBronze);
        flute.position.set(Math.cos(a) * L.rShaft * 0.94, fluteY, Math.sin(a) * L.rShaft * 0.94);
        flute.rotation.y = -a;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // 3. Sculpted Warded Key Bit (+X Silhouette)
    const bitPts = [
        [0, L.bitTopY],
        [L.bitLen, L.bitTopY],
        [L.bitLen, L.bitTopY - L.bitH * 0.30],
        [L.bitLen * 0.78, L.bitTopY - L.bitH * 0.30],
        [L.bitLen * 0.78, L.bitTopY - L.bitH * 0.52],
        [L.bitLen * 0.96, L.bitTopY - L.bitH * 0.52],
        [L.bitLen * 0.96, L.bitBotY],
        [L.bitLen * 0.64, L.bitBotY],
        [L.bitLen * 0.64, L.bitBotY + L.bitH * 0.30],
        [L.bitLen * 0.44, L.bitBotY + L.bitH * 0.30],
        [L.bitLen * 0.44, L.bitBotY],
        [L.bitLen * 0.18, L.bitBotY],
        [L.bitLen * 0.18, L.bitBotY + L.bitH * 0.22],
        [0, L.bitBotY + L.bitH * 0.22]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThick, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.003 * S,
        bevelSegments: 2
    }));
    animGroup.add(markNamedPart(makeMesh('key_bit_plate', bitGeo, matBrass)));
    bitGeo.dispose();

    const wardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bitLen * 0.62, 0.016 * S, L.bitThick + 0.010 * S, 0.004 * S, 2, 2.3));
    const wardBar = makeMesh('key_bit_ward_bar', wardBarGeo, matBronze);
    wardBar.position.set(L.bitLen * 0.46, L.bitTopY - L.bitH * 0.18, 0);
    animGroup.add(wardBar);
    wardBarGeo.dispose();

    const toothCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, L.bitThick + 0.008 * S, 0.004 * S, 2, 2.3));
    const toothCap1 = makeMesh('key_bit_tooth_cap_1', toothCapGeo, matBronze);
    toothCap1.position.set(L.bitLen * 0.80, L.bitBotY + 0.014 * S, 0);
    animGroup.add(toothCap1);

    const toothCap2 = makeMesh('key_bit_tooth_cap_2', toothCapGeo, matBronze);
    toothCap2.position.set(L.bitLen * 0.31, L.bitBotY + 0.014 * S, 0);
    animGroup.add(toothCap2);
    toothCapGeo.dispose();

    // 4. Ornate Carved Octagonal Crest Bow, Inner Bezel & Front/Back Heraldic Medallion
    const makeRingPolygon = (radius, sides, offsetAngle) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = offsetAngle + (i / sides) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const bowOuterPts = makeRingPolygon(L.rBow, 8, Math.PI / 8);
    const bowInnerHole = makeRingPolygon(L.rMedallion * 0.94, 16, 0);
    const bowFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowOuterPts, L.bowThick, 0.005 * S, {
        axis: 'z',
        cornerRadius: 0.010 * S,
        bevelSegments: 2,
        holes: [bowInnerHole]
    }));
    const bowFrame = markNamedPart(makeMesh('key_bow_frame', bowFrameGeo, matBrass));
    bowFrame.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowFrame);
    bowFrameGeo.dispose();

    const bezelOuterPts = makeRingPolygon(L.rMedallion * 1.12, 16, 0);
    const bezelInnerHole = makeRingPolygon(L.rMedallion * 0.92, 16, 0);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, L.bowThick + 0.008 * S, 0.003 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [bezelInnerHole]
    }));
    const bowBezel = makeMesh('key_bow_bezel', bezelGeo, matBronze);
    bowBezel.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowBezel);
    bezelGeo.dispose();

    const medHalfZ = L.bowThick * 0.42;
    const medallionGeo = makeLatheProfile([
        [0, -medHalfZ],
        [L.rMedallion * 0.96, -medHalfZ],
        [L.rMedallion * 0.96, medHalfZ],
        [0, medHalfZ]
    ], 18);
    const medallion = markNamedPart(makeMesh('key_crest_medallion', medallionGeo, matVelvet));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.bowCenterY, 0);
    animGroup.add(medallion);
    medallionGeo.dispose();

    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('key_crest_decal_front', medallion, matCrestDecal, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });
    mountSurfaceDecal('key_crest_decal_back', medallion, matCrestDecal, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    const bowPegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.bowThick + 0.010 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const peg = makeMesh(`key_bow_rivet_${i + 1}`, bowPegGeo, matBronze);
        peg.position.set(Math.cos(a) * L.rBow * 0.86, L.bowCenterY + Math.sin(a) * L.rBow * 0.86, 0);
        peg.rotation.z = a;
        animGroup.add(peg);
    }
    bowPegGeo.dispose();

    // 5. Crown Finial Cradle & Animated Arcane Core Gem (core_pivot)
    const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.012 * S],
        [0.024 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 12));
    const crownBase = markNamedPart(makeMesh('key_crown_base', crownBaseGeo, matBrass));
    crownBase.position.set(0, L.bowTopY - 0.010 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const prongPts = [
            [c * 0.022 * S, L.bowTopY + 0.004 * S, s * 0.022 * S],
            [c * 0.032 * S, L.crownGemY - 0.004 * S, s * 0.032 * S],
            [c * 0.024 * S, L.crownGemY + 0.016 * S, s * 0.024 * S]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0065 * S, 0.0055 * S, 0.004 * S], 8, 6);
        animGroup.add(makeMesh(`key_crown_prong_${i + 1}`, prongGeo, matBronze));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownGemY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const gemMesh = markNamedPart(makeMesh('key_crest_gem', gemGeo, matGem));
    gemMesh.scale.set(0.92, 1.24, 0.80);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. Optional Carved Baroque Crest Scrollwork & Cross-Ward (Structure Knob 1)
    if (L.hasCrestScrolls) {
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const scrollPts = [
                [sgn * L.rCollar * 0.72, L.collarY + 0.006 * S, 0],
                [sgn * (L.rBow + 0.024 * S), L.bowCenterY - L.rBow * 0.55, 0],
                [sgn * (L.rBow + 0.034 * S), L.bowCenterY + L.rBow * 0.10, 0],
                [sgn * (L.rBow + 0.012 * S), L.bowCenterY + L.rBow * 0.62, 0],
                [sgn * L.rBow * 0.66, L.bowCenterY + L.rBow * 0.78, 0]
            ];
            const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                scrollPts,
                [0.011 * S, 0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S],
                16,
                8,
                { profile: 'strap', normalHint: [0, 0, 1], aspect: 1.35 }
            ));
            animGroup.add(markNamedPart(makeMesh(`key_scroll_wing_${tag}`, scrollGeo, matBrass)));
            scrollGeo.dispose();

            const bead = makeMesh(`key_scroll_bead_${tag}`, rivetGeo, matBronze);
            bead.scale.setScalar(1.45);
            bead.position.set(sgn * (L.rBow + 0.026 * S), L.bowCenterY - L.rBow * 0.22, 0);
            animGroup.add(bead);

            const spikePts = [
                [sgn * 0.024 * S, L.bowTopY - 0.002 * S, 0],
                [sgn * 0.044 * S, L.bowTopY + 0.024 * S, 0],
                [sgn * 0.056 * S, L.bowTopY + 0.044 * S, 0]
            ];
            const spikeGeo = makeTaperedTube(spikePts, [0.009 * S, 0.007 * S, 0.003 * S], 8, 6);
            animGroup.add(makeMesh(`key_crown_spike_${tag}`, spikeGeo, matBrass));
            spikeGeo.dispose();
        }

        const crossWardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, L.bitThick * 0.90, 0.004 * S, 2, 2.3));
        const crossWard = makeMesh('key_bit_upper_ward', crossWardGeo, matBronze);
        crossWard.position.set(-0.024 * S, L.bitTopY - L.bitH * 0.14, 0);
        animGroup.add(crossWard);
        crossWardGeo.dispose();
    }

    // 7. Optional Velvet Collar Cord & Skinned Silk Tassel (Structure Knob 2)
    if (L.hasTassel) {
        const cordWrapGeo = makeLatheProfile([
            [0, L.collarY - 0.014 * S],
            [L.rCollar + 0.006 * S, L.collarY - 0.012 * S],
            [L.rCollar + 0.008 * S, L.collarY],
            [L.rCollar + 0.006 * S, L.collarY + 0.012 * S],
            [0, L.collarY + 0.014 * S]
        ], 16);
        animGroup.add(makeMesh('key_cord_wrap', cordWrapGeo, matVelvet));
        cordWrapGeo.dispose();

        const claspX = -(L.rCollar + 0.014 * S);
        const claspY = L.collarY - 0.008 * S;
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S],
            [0.013 * S, -0.014 * S],
            [0.011 * S, 0.006 * S],
            [0.006 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 10));
        const clasp = makeMesh('key_tassel_clasp', claspGeo, matBrass);
        clasp.position.set(claspX, claspY, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselLen = Math.min(0.135 * S, Math.max(0.085 * S, (claspY - L.bitBotY) * 0.62));
        const tasselPts = [
            [claspX, claspY - 0.006 * S, 0],
            [claspX - 0.008 * S, claspY - tasselLen * 0.35, 0.004 * S],
            [claspX - 0.012 * S, claspY - tasselLen * 0.70, 0.008 * S],
            [claspX - 0.009 * S, claspY - tasselLen, 0.006 * S]
        ];
        const tasselRig = makeSkinnedTube(
            'key_silk_tassel',
            tasselPts,
            [0.008 * S, 0.013 * S, 0.018 * S, 0.015 * S],
            matVelvet,
            { boneCount: 3, bonePrefix: 'tassel', parent: animGroup, pinRoot: true, tubularSeg: 14, radialSeg: 8 }
        );
        markNamedPart(tasselRig.mesh);
        for (const bone of tasselRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-24, 24], z: [-24, 24] }
            });
        }

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S],
            [0.014 * S, -0.006 * S],
            [0.014 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 10));
        const ferrule = makeMesh('key_tassel_ferrule', ferruleGeo, matBronze);
        ferrule.position.set(claspX - 0.005 * S, claspY - tasselLen * 0.24, 0.003 * S);
        animGroup.add(ferrule);
        ferruleGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crest_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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