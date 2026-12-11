// Asset: giant_dining_fork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z tine spread, +-X scoop)
// 5-Layer vinyl_chibi banquet polearm fork with curved lofted tines, royal hallmark crests, core gem & skinned ribbon

export const meta = {
    id: 'giant_dining_fork',
    name: 'Giant Dining Fork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'fork', 'utensil', 'banquet', 'chef', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_silver', options: ['royal_silver', 'banquet_gold', 'copper_chef'] },
        tineLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.02 },
        forkWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        tineCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4'] },
        hasNapkinRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Banquet Fork', values: { finish: 'royal_silver', tineLength: 0.48, forkWidth: 0.34, tineCount: '4', hasNapkinRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dessert Trident', values: { finish: 'copper_chef', tineLength: 0.36, forkWidth: 0.26, tineCount: '3', hasNapkinRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Feast Greatfork', values: { finish: 'banquet_gold', tineLength: 0.62, forkWidth: 0.44, tineCount: '4', hasNapkinRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Gala Fork', values: { finish: 'royal_silver', tineLength: 0.50, forkWidth: 0.36, tineCount: '4', hasNapkinRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Three-Pronged Pitchfork', values: { finish: 'copper_chef', tineLength: 0.56, forkWidth: 0.40, tineCount: '3', hasNapkinRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_soup_ladle', 'royal_chef_hat', 'banquet_roast_platter', 'giant_carving_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_silver', 'banquet_gold', 'copper_chef'], 'royal_silver');
    const tineLength = clamp(options.tineLength, 0.36, 0.62, 0.48);
    const forkWidth = clamp(options.forkWidth, 0.26, 0.44, 0.34);
    const tineCount = pick(String(options.tineCount ?? '4'), ['3', '4'], '4');
    const hasNapkinRibbon = options.hasNapkinRibbon !== undefined ? Boolean(options.hasNapkinRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, tineLength, forkWidth, tineCount, hasNapkinRibbon, nightMode, scale: S });

    const rarityMap = { royal_silver: 'epic', banquet_gold: 'legendary', copper_chef: 'rare' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        royal_silver: { metal: '#DCE4EE', trim: '#D4A24C', core: '#323844', grip: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' },
        banquet_gold: { metal: '#E5BC5E', trim: '#FFF1C9', core: '#3B2F26', grip: '#4E2A22', ribbon: '#2F6FD6', glow: '#00E5FF' },
        copper_chef: { metal: '#C97B53', trim: '#D8B168', core: '#2E323B', grip: '#4A3424', ribbon: '#3B8C5A', glow: '#FF6B2B' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_silver;

    const tineNum = tineCount === '3' ? 3 : 4;
    const L = strictLayout({
        S,
        tineNum,
        gripLen: 0.28 * S,
        rGrip: 0.028 * S,
        tailLen: 0.34 * S,
        tailThickX: 0.036 * S,
        tailWBase: 0.064 * S,
        tailWEnd: 0.118 * S,
        stemLen: 0.26 * S,
        rStem: 0.025 * S,
        bolsterW: Math.max(0.17, forkWidth * 0.54) * S,
        bolsterH: 0.082 * S,
        bolsterThickX: 0.062 * S,
        rGem: 0.036 * S,
        shoulderW: forkWidth * S,
        shoulderH: 0.175 * S,
        shoulderThickX: 0.044 * S,
        tineLen: tineLength * S,
        tineThickX: 0.028 * S,
        rRivet: 0.011 * S
    });

    const matMetal = makeMat('mat_fork_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_fork_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_fork_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_fork_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matRibbon = makeMat('mat_fork_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.14,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35, nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_silver;
        if (matByName.mat_fork_metal) matByName.mat_fork_metal.color.set(p.metal);
        if (matByName.mat_fork_trim) matByName.mat_fork_trim.color.set(p.trim);
        if (matByName.mat_fork_core) matByName.mat_fork_core.color.set(p.core);
        if (matByName.mat_fork_grip) matByName.mat_fork_grip.color.set(p.grip);
        if (matByName.mat_fork_ribbon) matByName.mat_fork_ribbon.color.set(p.ribbon);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_fork_gem, p.glow, 0.35);
            setNightEmissive(matByName.mat_fork_gem, p.glow, 1.45);
        }
    });

    // 1. Ergonomic Leather-Wrapped Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Fiddle-Pattern Silverware Handle Tail below grip
    const tailTopY = gripRes.pommelBottomY + 0.018 * S;
    const tailBotY = tailTopY - L.tailLen;
    const tw0 = L.tailWBase * 0.5;
    const tw1 = L.tailWEnd * 0.5;
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-tw0, 0], [tw0, 0],
        [tw0 * 0.88, -L.tailLen * 0.28],
        [tw1 * 0.92, -L.tailLen * 0.68],
        [tw1, -L.tailLen * 0.86],
        [tw1 * 0.56, -L.tailLen],
        [-tw1 * 0.56, -L.tailLen],
        [-tw1, -L.tailLen * 0.86],
        [-tw1 * 0.92, -L.tailLen * 0.68],
        [-tw0 * 0.88, -L.tailLen * 0.28]
    ], L.tailThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const tailMesh = markNamedPart(makeMesh('fork_handle_tail', tailGeo, matMetal));
    tailMesh.position.set(0, tailTopY, 0);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.tailLen * 0.44, L.tailWEnd * 0.56, 0.006 * S, 2, 2.4));
        const cartouche = makeMesh(`handle_cartouche_${sx > 0 ? 'f' : 'b'}`, cartoucheGeo, matTrim);
        cartouche.position.set(sx * (L.tailThickX * 0.5 + 0.002 * S), tailTopY - L.tailLen * 0.72, 0);
        animGroup.add(cartouche);
        cartoucheGeo.dispose();

        const tailRivet = makeMesh(`handle_tail_rivet_${sx > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
        tailRivet.position.set(sx * (L.tailThickX * 0.5 + 0.009 * S), tailTopY - L.tailLen * 0.72, 0);
        animGroup.add(tailRivet);
    }

    const finialRingGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12);
    const finialRing = makeMesh('fork_finial_ring', finialRingGeo, matTrim);
    finialRing.position.set(0, tailBotY - 0.012 * S, 0);
    finialRing.rotation.y = Math.PI * 0.5;
    animGroup.add(finialRing);
    finialRingGeo.dispose();

    // 3. Fluted Neck Stem & Collar Rings above grip
    const stemBaseY = gripRes.topY - 0.014 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStem * 1.38, 0], [L.rStem * 1.44, L.stemLen * 0.12],
        [L.rStem * 1.04, L.stemLen * 0.24], [L.rStem * 0.92, L.stemLen * 0.54],
        [L.rStem * 1.18, L.stemLen * 0.80], [L.rStem * 1.48, L.stemLen * 0.94],
        [L.rStem * 1.42, L.stemLen], [0, L.stemLen]
    ], 16), 0.12);
    const stemMesh = markNamedPart(makeMesh('fork_neck_stem', stemGeo, matMetal));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    for (const [idx, frac] of [0.16, 0.84].entries()) {
        const ringGeo = new THREE.TorusGeometry(L.rStem * (idx === 0 ? 1.36 : 1.42), 0.008 * S, 8, 16);
        const ring = makeMesh(`fork_stem_collar_${idx + 1}`, ringGeo, matTrim);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, stemBaseY + L.stemLen * frac, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    // 4. Ornate Banquet Neck Bolster & Energy Core Gem
    const bolsterY = stemBaseY + L.stemLen + 0.022 * S;
    const bw = L.bolsterW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw, 0.018 * S], [-bw * 0.68, -0.032 * S], [0, -0.044 * S],
        [bw * 0.68, -0.032 * S], [bw, 0.018 * S], [bw * 0.88, 0.046 * S],
        [bw * 0.36, 0.034 * S], [0, 0.050 * S], [-bw * 0.36, 0.034 * S], [-bw * 0.88, 0.046 * S]
    ], L.bolsterThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('fork_neck_bolster', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    for (const sz of [-1, 1]) {
        const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.78, 0.044 * S, 0.040 * S, 0.010 * S, 2, 2.4));
        const scrollCap = makeMesh(`bolster_scroll_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matCore);
        scrollCap.position.set(0, bolsterY + 0.022 * S, sz * (bw - 0.008 * S));
        animGroup.add(scrollCap);
        scrollGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'p' : 'n'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.bolsterThickX * 0.50), bolsterY + 0.006 * S, sz * (bw * 0.60));
            animGroup.add(riv);
        }
    }

    for (const sx of [-1, 1]) {
        const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.92, 0.008 * S, 8, 16);
        const bezel = makeMesh(`bolster_gem_bezel_${sx > 0 ? 'f' : 'b'}`, bezelGeo, matCore);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.bolsterThickX * 0.48), bolsterY + 0.004 * S, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('fork_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Sculpted Fork Shoulder / Bridge + Dual-Face Royal Culinary Crest Decals
    const shoulderBaseY = bolsterY + 0.028 * S;
    const shoulderTopY = shoulderBaseY + L.shoulderH;
    const sw = L.shoulderW * 0.5;
    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.52, 0], [bw * 0.52, 0],
        [sw * 0.82, L.shoulderH * 0.34],
        [sw, L.shoulderH * 0.72],
        [sw * 0.98, L.shoulderH],
        [-sw * 0.98, L.shoulderH],
        [-sw, L.shoulderH * 0.72],
        [-sw * 0.82, L.shoulderH * 0.34]
    ], L.shoulderThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const shoulderMesh = markNamedPart(makeMesh('fork_head_shoulder', shoulderGeo, matMetal));
    shoulderMesh.position.set(0, shoulderBaseY, 0);
    animGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const tangSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderThickX * 1.14, L.shoulderH * 0.62, L.shoulderW * 0.24, 0.008 * S, 2, 2.4));
    const tangSpine = makeMesh('fork_shoulder_tang', tangSpineGeo, matCore);
    tangSpine.position.set(0, shoulderBaseY + L.shoulderH * 0.44, 0);
    animGroup.add(tangSpine);
    tangSpineGeo.dispose();

    for (const sz of [-1, 1]) {
        const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderThickX * 1.18, L.shoulderH * 0.36, 0.024 * S, 0.007 * S, 2, 2.4));
        const sideTrim = makeMesh(`shoulder_side_trim_${sz > 0 ? 'f' : 'b'}`, sideTrimGeo, matTrim);
        sideTrim.position.set(0, shoulderBaseY + L.shoulderH * 0.74, sz * (sw - 0.004 * S));
        animGroup.add(sideTrim);
        sideTrimGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_fork_hallmark', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 56, cy + 16);
        ctx2d.lineTo(cx - 46, cy - 36);
        ctx2d.lineTo(cx - 18, cy - 8);
        ctx2d.lineTo(cx, cy - 52);
        ctx2d.lineTo(cx + 18, cy - 8);
        ctx2d.lineTo(cx + 46, cy - 36);
        ctx2d.lineTo(cx + 56, cy + 16);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL', cx, cy + 48, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });

    const plaqueW = Math.min(L.shoulderH * 0.56, L.shoulderW * 0.36);
    for (const sx of [-1, 1]) {
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, plaqueW, plaqueW, 0.005 * S, 2, 2.5));
        const plaque = makeMesh(`shoulder_crest_plaque_${sx > 0 ? 'f' : 'b'}`, plaqueGeo, matTrim);
        plaque.position.set(sx * (L.shoulderThickX * 0.50 + 0.003 * S), shoulderBaseY + L.shoulderH * 0.50, 0);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        mountSurfaceDecal(`fork_hallmark_decal_${sx > 0 ? 'f' : 'b'}`, plaque, crestMat, [plaqueW * 0.86, plaqueW * 0.86], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Sculpted Curved Dining Tines (3 or 4 via structure knob) + Valley Gussets
    const tineProfile = [
        [0, 1.0], [0.82, 0.55], [0.82, -0.55], [0, -1.0], [-0.82, -0.55], [-0.82, 0.55]
    ];
    const outerSpan = sw * 0.82;
    const tineBaseW = (L.shoulderW / (L.tineNum * 2.15));
    let maxTipY = shoulderTopY + L.tineLen;
    let tipEndX = 0;

    for (let i = 0; i < L.tineNum; i++) {
        const u = L.tineNum === 1 ? 0 : (i / (L.tineNum - 1)) * 2 - 1;
        const isOuter = Math.abs(u) > 0.9;
        const zRoot = u * outerSpan;
        const tLen = L.tineLen * (isOuter ? 0.97 : 1.0);
        const wZ = tineBaseW * (isOuter ? 1.16 : 0.96);
        const wX = L.tineThickX * (isOuter ? 1.06 : 0.96);

        const pathPts = [];
        const samples = 6;
        for (let k = 0; k <= samples; k++) {
            const t = k / samples;
            const y = (shoulderTopY - 0.022 * S) + t * (tLen + 0.022 * S);
            const scoopX = (-0.032 * S * Math.sin(t * Math.PI * 0.82)) + (0.026 * S * t * t);
            const z = zRoot * (1 - 0.06 * t * t);
            pathPts.push([scoopX, y, z]);
            if (k === samples && !isOuter) {
                maxTipY = y;
                tipEndX = scoopX;
            }
        }

        const stations = [
            { t: 0.0, profile: tineProfile, scaleX: wX * 0.56, scaleY: wZ * 0.62 },
            { t: 0.25, profile: tineProfile, scaleX: wX * 0.50, scaleY: wZ * 0.52 },
            { t: 0.58, profile: tineProfile, scaleX: wX * 0.42, scaleY: wZ * 0.44 },
            { t: 0.86, profile: tineProfile, scaleX: wX * 0.30, scaleY: wZ * 0.32 },
            { t: 1.0, profile: tineProfile, scaleX: wX * 0.14, scaleY: wZ * 0.15 }
        ];

        const tineGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
            tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
        }), 0.15);
        const tineMesh = markNamedPart(makeMesh(`fork_tine_${i + 1}`, tineGeo, matMetal));
        animGroup.add(tineMesh);
        tineGeo.dispose();

        if (i < L.tineNum - 1) {
            const uNext = ((i + 1) / (L.tineNum - 1)) * 2 - 1;
            const zMid = ((u + uNext) * 0.5) * outerSpan;
            const valleyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderThickX * 0.86, 0.030 * S, tineBaseW * 0.72, 0.008 * S, 2, 2.5));
            const valleyBead = makeMesh(`fork_valley_gusset_${i + 1}`, valleyGeo, matTrim);
            valleyBead.position.set(-0.004 * S, shoulderTopY - 0.004 * S, zMid);
            animGroup.add(valleyBead);
            valleyGeo.dispose();
        }
    }

    // 7. Optional Asymmetric Banquet Napkin Ribbon & Skinned Tail (structure knob)
    if (hasNapkinRibbon) {
        const ribY = bolsterY - 0.052 * S;
        const wrapGeo = new THREE.TorusGeometry(L.rStem * 1.56, 0.013 * S, 8, 16);
        const wrapMesh = markNamedPart(makeMesh('fork_ribbon_wrap', wrapGeo, matRibbon));
        wrapMesh.rotation.x = Math.PI * 0.5;
        wrapMesh.position.set(0, ribY, 0);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const knotGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const knotMesh = makeMesh('fork_ribbon_knot', knotGeo, matRibbon);
        knotMesh.position.set(0.020 * S, ribY - 0.004 * S, 0.038 * S);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [idx, sz] of [-1, 1].entries()) {
            const loopGeo = makeTaperedTube([
                [0.020 * S, ribY - 0.004 * S, 0.038 * S],
                [0.044 * S, ribY + 0.018 * S * sz, 0.068 * S + 0.012 * S * sz],
                [0.024 * S, ribY - 0.016 * S * sz, 0.046 * S]
            ], [0.009 * S, 0.016 * S, 0.009 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            animGroup.add(makeMesh(`fork_ribbon_loop_${idx + 1}`, loopGeo, matRibbon));
            loopGeo.dispose();
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.022 * S, ribY - 0.010 * S, 0.040 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbonTail = makeSkinnedTube('fork_ribbon_tail', [
            [0, 0, 0], [0.014 * S, -0.072 * S, 0.018 * S], [0.022 * S, -0.150 * S, 0.028 * S]
        ], [0.016 * S, 0.026 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of ribbonTail.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.14 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [tipEndX, maxTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fork_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}