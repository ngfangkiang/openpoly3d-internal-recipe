// Asset: bardic_bow_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hybrid bardic recurve bow & carved pear-shaped lute resonator with harmonic crystal core and skinned silk tassel.
export const meta = {
    id: 'bardic_bow_lute',
    name: 'Bardic Bow Lute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'musical_instrument', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'lute', 'bard', 'instrument', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.36, step: 0.08 },
        luteBodyWidth: { type: 'number', group: 'proportion', default: 0.23, min: 0.18, max: 0.28, step: 0.02 },
        hasBardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Minstrel Bow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.18, luteBodyWidth: 0.23, hasBardTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Short Lute-Bow', values: { rarity: 'rare', accentColor: '', bowSpan: 0.96, luteBodyWidth: 0.18, hasBardTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Concert Longbow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.36, luteBodyWidth: 0.28, hasBardTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Resonance Bow', values: { rarity: 'epic', accentColor: '#00E5FF', bowSpan: 1.22, luteBodyWidth: 0.24, hasBardTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep-Body War Lute', values: { rarity: 'epic', accentColor: '#FF9E2C', bowSpan: 1.10, luteBodyWidth: 0.26, hasBardTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'bardic_song_quiver', 'elven_leaf_cloak', 'acoustic_lute_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.96, 1.36, 1.18);
    const luteBodyWidth = clamp(options.luteBodyWidth, 0.18, 0.28, 0.23);
    const hasBardTassel = options.hasBardTassel !== undefined ? Boolean(options.hasBardTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowSpan, luteBodyWidth, hasBardTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { spruce: '#D9B382', walnut: '#6E4726', ebony: '#2D2724', brass: '#B8C4D0', string: '#DCE4EC', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { spruce: '#CFA77B', walnut: '#4B2E39', ebony: '#241E28', brass: '#9E85C4', string: '#D4DCED', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { spruce: '#E2BE87', walnut: '#7A4824', ebony: '#2B221D', brass: '#D4A24C', string: '#E6EEF5', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = bowSpan * 0.5 * S;
    const luteW = luteBodyWidth * S;
    const luteH = 0.29 * S;
    const luteCenterY = -0.215 * S;
    const luteCenterZ = -0.012 * S;
    const luteThickX = 0.056 * S;
    const luteFaceX = luteThickX * 0.5;
    const stringZ = -0.168 * S;

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.023 * S,
        halfSpan,
        luteW,
        luteH,
        luteCenterY,
        luteCenterZ,
        luteThickX,
        luteFaceX,
        luteTopY: luteCenterY + luteH * 0.5,
        luteBotY: luteCenterY - luteH * 0.5,
        arrowRestY: 0.098 * S,
        coreY: 0.168 * S,
        coreZ: 0.022 * S,
        bridgeY: luteCenterY - luteH * 0.24,
        nutY: 0.232 * S,
        nockTopY: halfSpan - 0.012 * S,
        nockBotY: -halfSpan + 0.012 * S,
        stringZ,
        muzzleZ: 0.12 * S,
        rBowString: 0.0046 * S,
        rLuteString: 0.0024 * S
    });

    const matSpruce = makeMat('mat_lute_spruce', 'wood_natural', { color: pal.spruce, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matWalnut = makeMat('mat_lute_walnut', 'wood_natural', { color: pal.walnut, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matEbony = makeMat('mat_lute_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.58, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matString = makeMat('mat_bow_string', 'metal_hardware', { color: pal.string, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTassel = makeMat('mat_bard_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_harmonic_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_spruce) matByName.mat_lute_spruce.color.set(p.spruce);
        if (matByName.mat_lute_walnut) matByName.mat_lute_walnut.color.set(p.walnut);
        if (matByName.mat_lute_ebony) matByName.mat_lute_ebony.color.set(p.ebony);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bard_tassel) matByName.mat_bard_tassel.color.set(p.tassel);
        if (matByName.mat_harmonic_gem) {
            matByName.mat_harmonic_gem.color.set(g);
            setDayEmissive(matByName.mat_harmonic_gem, g, 0.35);
            setNightEmissive(matByName.mat_harmonic_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Leather-Wrapped Bow Riser Grip at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_riser_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper Riser Throat & Harmonic Crystal Window Frame
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, 0.072 * S],
        [0.032 * S, 0.072 * S],
        [0.056 * S, 0.135 * S],
        [0.052 * S, 0.215 * S],
        [0.020 * S, 0.258 * S],
        [-0.036 * S, 0.246 * S],
        [-0.044 * S, 0.155 * S]
    ], 0.054 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const riserMesh = markNamedPart(makeMesh('bow_upper_riser', riserGeo, matWalnut));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    // Carved Brass Arrow-Rest Shelf on +X/+Z above grip (clear +Z bore corridor)
    const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.022 * S],
        [0.038 * S, -0.018 * S],
        [0.046 * S, 0.024 * S],
        [0.014 * S, 0.044 * S],
        [-0.018 * S, 0.026 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const shelfMesh = markNamedPart(makeMesh('bow_arrow_rest', shelfGeo, matBrass));
    shelfMesh.position.set(0.018 * S, L.arrowRestY - 0.006 * S, 0.022 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // 2. Pear-Shaped Lute Soundbox (Spruce Soundboard on +X, Vaulted Stave Bowl on -X)
    const hw = L.luteW * 0.5;
    const hh = L.luteH * 0.5;
    const soundboxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, hh],
        [hw * 0.58, hh * 0.68],
        [hw * 0.96, hh * 0.10],
        [hw * 1.0, -hh * 0.42],
        [hw * 0.68, -hh * 0.88],
        [0, -hh],
        [-hw * 0.68, -hh * 0.88],
        [-hw * 1.0, -hh * 0.42],
        [-hw * 0.96, hh * 0.10],
        [-hw * 0.58, hh * 0.68]
    ], L.luteThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.10);
    const soundboxMesh = markNamedPart(makeMesh('lute_soundbox', soundboxGeo, matSpruce));
    soundboxMesh.position.set(0, L.luteCenterY, L.luteCenterZ);
    animGroup.add(soundboxMesh);
    soundboxGeo.dispose();

    // Vaulted Ribbed Lute Bowl on -X (for rich back_34 & top_down silhouette)
    const bowlLathe = makeLatheProfile([
        [0, -hh * 0.92],
        [hw * 0.54, -hh * 0.80],
        [hw * 0.92, -hh * 0.36],
        [hw * 0.88, hh * 0.14],
        [hw * 0.50, hh * 0.66],
        [0, hh * 0.90]
    ], 16, [0.46, 1.0, 0.96]);
    const bowlMesh = markNamedPart(makeMesh('lute_vault_bowl', bowlLathe, matWalnut));
    bowlMesh.position.set(-0.020 * S, L.luteCenterY, L.luteCenterZ);
    animGroup.add(bowlMesh);
    bowlLathe.dispose();

    // 5 Contrasting Brass-Edged Stave Ribs hugging the -X vaulted bowl
    for (let i = 0; i < 5; i++) {
        const u = (i - 2) / 2;
        const zOff = u * hw * 0.64;
        const xBulge = -0.022 * S - Math.cos(u * 1.15) * (hw * 0.46);
        const ribPts = [
            [-0.018 * S, L.luteTopY - 0.018 * S, L.luteCenterZ + zOff * 0.32],
            [xBulge * 0.86, L.luteCenterY + hh * 0.22, L.luteCenterZ + zOff * 0.90],
            [xBulge, L.luteCenterY - hh * 0.28, L.luteCenterZ + zOff],
            [-0.018 * S, L.luteBotY + 0.018 * S, L.luteCenterZ + zOff * 0.36]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.009 * S, 0.009 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`lute_bowl_rib_${i + 1}`, ribGeo, i === 2 ? matBrass : matEbony));
        ribGeo.dispose();
    }

    // Ornate Circular Rosette Soundhole Decal + Brass Bezel on +X Soundboard
    const rosetteMat = makeCanvasDecal('mat_lute_rosette', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx2d.fillStyle = '#1E1510';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.spruce;
        ctx2d.lineWidth = 5;
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(ang) * rMax * 0.42, cy + Math.sin(ang) * rMax * 0.42, rMax * 0.32, rMax * 0.14, ang, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });

    const rRosette = Math.min(L.luteW, L.luteH) * 0.42;
    mountSurfaceDecal('lute_rosette_decal', soundboxMesh, rosetteMat, [rRosette, rRosette], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.015 * S], parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(rRosette * 0.52, 0.0065 * S, 8, 20);
    bezelGeo.rotateY(Math.PI * 0.5);
    const bezelMesh = makeMesh('lute_rosette_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(L.luteFaceX + 0.002 * S, L.luteCenterY + 0.015 * S, L.luteCenterZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Carved Ebony Acoustic Bridge & Brass Tailpiece
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.luteW * 0.56, 0.005 * S, 2, 2.4));
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matEbony));
    bridgeMesh.position.set(L.luteFaceX + 0.004 * S, L.bridgeY, L.luteCenterZ);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const tailpieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.luteThickX * 0.84, 0.036 * S, 0.056 * S, 0.008 * S, 2, 2.4));
    const tailpieceMesh = makeMesh('lute_tailpiece', tailpieceGeo, matBrass);
    tailpieceMesh.position.set(0, L.luteBotY + 0.006 * S, L.luteCenterZ);
    animGroup.add(tailpieceMesh);
    tailpieceGeo.dispose();

    // 3. Sculpted Upper & Lower Recurve Bow Limbs + Brass Siyah Scroll Finials
    const upperLimbPts = [
        [0, 0.215 * S, 0.010 * S],
        [0, 0.34 * S, 0.024 * S],
        [0, L.halfSpan * 0.78, -0.045 * S],
        [0, L.halfSpan * 0.94, -0.118 * S],
        [0, L.halfSpan, -0.155 * S]
    ];
    const upperLimbGeo = makeTaperedTube(upperLimbPts, [0.026 * S, 0.023 * S, 0.018 * S, 0.014 * S, 0.011 * S], 18, 10, { profile: 'd_trim', aspect: 0.78 });
    const upperLimbMesh = markNamedPart(makeMesh('bow_limb_upper', upperLimbGeo, matWalnut));
    animGroup.add(upperLimbMesh);
    upperLimbGeo.dispose();

    const lowerLimbPts = [
        [0, L.luteBotY + 0.022 * S, L.luteCenterZ],
        [0, -0.40 * S, 0.014 * S],
        [0, -L.halfSpan * 0.78, -0.048 * S],
        [0, -L.halfSpan * 0.94, -0.118 * S],
        [0, -L.halfSpan, -0.155 * S]
    ];
    const lowerLimbGeo = makeTaperedTube(lowerLimbPts, [0.025 * S, 0.022 * S, 0.018 * S, 0.014 * S, 0.011 * S], 18, 10, { profile: 'd_trim', aspect: 0.78 });
    const lowerLimbMesh = markNamedPart(makeMesh('bow_limb_lower', lowerLimbGeo, matWalnut));
    animGroup.add(lowerLimbMesh);
    lowerLimbGeo.dispose();

    // Brass Limb Collars & Siyah Scroll Tips
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.058 * S, 0.008 * S, 2, 2.5));
        const collar = makeMesh(`bow_limb_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(0, sy > 0 ? 0.242 * S : L.luteBotY - 0.014 * S, sy > 0 ? 0.014 * S : L.luteCenterZ + 0.004 * S);
        animGroup.add(collar);
        collarGeo.dispose();

        const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.026 * S, -0.020 * S],
            [0.024 * S, -0.016 * S],
            [0.032 * S, 0.014 * S],
            [0.006 * S, 0.034 * S],
            [-0.028 * S, 0.024 * S],
            [-0.036 * S, 0.002 * S]
        ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const scroll = markNamedPart(makeMesh(`siyah_scroll_${tag}`, scrollGeo, matBrass));
        scroll.position.set(0, sy * (L.halfSpan - 0.004 * S), -0.156 * S);
        if (sy < 0) scroll.rotation.x = Math.PI;
        animGroup.add(scroll);
        scrollGeo.dispose();
    }

    // 4. Lute Fretboard Neck, Fret Bars, Pegbox & 4 Turned Tuning Pegs
    const neckPts = [
        [L.luteFaceX - 0.004 * S, L.luteTopY - 0.022 * S, L.luteCenterZ],
        [0.032 * S, 0.02 * S, -0.004 * S],
        [0.032 * S, 0.12 * S, 0.002 * S],
        [0.028 * S, L.nutY, 0.006 * S]
    ];
    const fretNeckGeo = makeTaperedTube(neckPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.013 * S], 12, 8, { profile: 'rect', aspect: 0.42 });
    const fretNeck = markNamedPart(makeMesh('lute_fretboard', fretNeckGeo, matEbony));
    animGroup.add(fretNeck);
    fretNeckGeo.dispose();

    const fretBarGeo = makeRoundedBox(0.010 * S, 0.0045 * S, 0.032 * S, 0.0018 * S, 1, 2.2);
    for (let f = 0; f < 6; f++) {
        const fy = -0.055 * S + f * 0.048 * S;
        const fz = L.luteCenterZ + (f / 5) * 0.018 * S;
        const fret = makeMesh(`lute_fret_${f + 1}`, fretBarGeo, matBrass);
        fret.position.set(0.036 * S, fy, fz);
        animGroup.add(fret);
    }
    fretBarGeo.dispose();

    const pegboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const pegbox = markNamedPart(makeMesh('lute_pegbox', pegboxGeo, matEbony));
    pegbox.position.set(0.010 * S, L.nutY + 0.042 * S, -0.004 * S);
    animGroup.add(pegbox);
    pegboxGeo.dispose();

    const pegLathe = makeLatheProfile([
        [0, 0],
        [0.0045 * S, 0.002 * S],
        [0.0045 * S, 0.024 * S],
        [0.0115 * S, 0.030 * S],
        [0.0125 * S, 0.042 * S],
        [0.006 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 10);
    for (let p = 0; p < 4; p++) {
        const side = p % 2 === 0 ? 1 : -1;
        const py = L.nutY + 0.016 * S + Math.floor(p / 2) * 0.042 * S;
        const peg = makeMesh(`lute_peg_${p + 1}`, pegLathe, matBrass);
        peg.position.set(0.010 * S + side * 0.016 * S, py, -0.004 * S);
        peg.rotation.z = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(peg);
    }
    pegLathe.dispose();

    // 5. Bowstring, Nocking Serving & 4 Lute Harmonic Strings
    const bowStrGeo = makeTaperedTube([
        [0, L.nockTopY, L.stringZ],
        [0, L.arrowRestY, L.stringZ],
        [0, L.nockBotY, L.stringZ]
    ], L.rBowString, 8, 6);
    animGroup.add(markNamedPart(makeMesh('bow_string_main', bowStrGeo, matString, false)));
    bowStrGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.026 * S], [0.0075 * S, -0.024 * S], [0.0085 * S, 0], [0.0075 * S, 0.024 * S], [0, 0.026 * S]
    ], 8);
    const serving = makeMesh('bow_string_serving', servingGeo, matBrass);
    serving.position.set(0, L.arrowRestY, L.stringZ);
    animGroup.add(serving);
    servingGeo.dispose();

    for (let sIdx = 0; sIdx < 4; sIdx++) {
        const u = (sIdx - 1.5) / 1.5;
        const zBridge = L.luteCenterZ + u * 0.028 * S;
        const zNut = 0.006 * S + u * 0.011 * S;
        const strGeo = makeTaperedTube([
            [L.luteFaceX + 0.013 * S, L.bridgeY + 0.006 * S, zBridge],
            [0.040 * S, 0.02 * S, (zBridge + zNut) * 0.5],
            [0.036 * S, L.nutY, zNut]
        ], L.rLuteString, 6, 6);
        animGroup.add(makeMesh(`lute_string_${sIdx + 1}`, strGeo, matString, false));
        strGeo.dispose();
    }

    // Decorative Brass Rivets on Riser
    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const ry of [0.115 * S, 0.215 * S]) {
            const riv = makeMesh(`riser_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0.15 * S ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * 0.027 * S, ry, 0.028 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Harmonic Resonance Crystal Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('harmonic_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const coreRingGeo = new THREE.TorusGeometry(0.042 * S, 0.005 * S, 6, 16);
        coreRingGeo.rotateY(Math.PI * 0.5);
        const coreRing = makeMesh('harmonic_core_ring', coreRingGeo, matBrass);
        coreRing.position.set(0, L.coreY, L.coreZ);
        animGroup.add(coreRing);
        coreRingGeo.dispose();
    }

    // 7. Optional Skinned Bardic Silk Tassel (3-Bone Chain)
    if (hasBardTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('bard_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, -L.halfSpan - 0.012 * S, -0.158 * S);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.halfSpan - 0.018 * S, -0.158 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bard_silk_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.012 * S],
            [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_lute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}