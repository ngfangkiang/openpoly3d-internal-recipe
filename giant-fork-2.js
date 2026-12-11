// Asset: giant_fork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi oversized dining battle fork (polearm/greatsword class) with curved forged tines,
// bolster energy core, royal culinary crest medallions, and skinned pommel ribbon.

export const meta = {
    id: 'giant_fork',
    name: 'Giant Battle Fork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'fork', 'giant_fork', 'polearm', 'culinary', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_silver', options: ['royal_silver', 'gilded_banquet', 'cast_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.14, max: 1.70, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        tineCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Silver Fork', values: { finish: 'royal_silver', accentColor: '', forkLength: 1.42, headWidth: 0.34, tineCount: '4', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cast-Iron Skewer', values: { finish: 'cast_iron', accentColor: '', forkLength: 1.14, headWidth: 0.26, tineCount: '3', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Banquet Trident', values: { finish: 'gilded_banquet', accentColor: '', forkLength: 1.70, headWidth: 0.44, tineCount: '4', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost-Feast Fork', values: { finish: 'royal_silver', accentColor: '#00E5FF', forkLength: 1.46, headWidth: 0.34, tineCount: '4', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Trident Fork', values: { finish: 'gilded_banquet', accentColor: '#FF9E2C', forkLength: 1.34, headWidth: 0.42, tineCount: '3', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_spoon', 'giant_butter_knife', 'banquet_chef_hero', 'royal_feast_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeRoundedBox,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_silver', 'gilded_banquet', 'cast_iron'], 'royal_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkLength = clamp(options.forkLength, 1.14, 1.70, 1.42);
    const headWidth = clamp(options.headWidth, 0.26, 0.44, 0.34);
    const tineCount = pick(String(options.tineCount ?? '4'), ['3', '4'], '4');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, forkLength, headWidth, tineCount, nightMode, scale: S });

    const rarityMap = { cast_iron: 'rare', royal_silver: 'epic', gilded_banquet: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic' });

    const PALETTES = {
        royal_silver: { steel: '#DCE4EE', brass: '#D4A24C', core: '#323A46', grip: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' },
        gilded_banquet: { steel: '#E8C56E', brass: '#C88A2E', core: '#3D2B1F', grip: '#6E2D32', ribbon: '#2F6FD6', glow: '#FFE066' },
        cast_iron: { steel: '#6A7380', brass: '#A67C46', core: '#262B33', grip: '#423024', ribbon: '#3B8C5A', glow: '#FF6B2B' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tineNum = tineCount === '3' ? 3 : 4;
    const totalLen = forkLength * S;
    const L = strictLayout({
        S,
        tineNum,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        neckLen: totalLen * 0.34,
        crownH: 0.16 * S,
        headW: headWidth * S,
        headThickX: 0.056 * S,
        tineLen: totalLen * 0.35,
        rTineBase: (tineNum === 3 ? 0.024 : 0.020) * S,
        rTineTip: 0.0075 * S,
        pommelTailLen: 0.18 * S,
        pommelW: 0.105 * S
    });

    const matSteel = makeMat('mat_fork_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_fork_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_fork_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_fork_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matRibbon = makeMat('mat_fork_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.steel);
        if (matByName.mat_fork_brass) matByName.mat_fork_brass.color.set(p.brass);
        if (matByName.mat_fork_core) matByName.mat_fork_core.color.set(p.core);
        if (matByName.mat_fork_grip) matByName.mat_fork_grip.color.set(p.grip);
        if (matByName.mat_fork_ribbon) matByName.mat_fork_ribbon.color.set(p.ribbon);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(g);
            setDayEmissive(matByName.mat_fork_gem, g, 0.35);
            setNightEmissive(matByName.mat_fork_gem, g, 1.45);
        }
    });

    // Layer 1: Ergonomic Wrapped Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'fork_grip_group'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Flared Cutlery Teardrop Handle Tail below pommel
    const tailTopY = gripRes.pommelBottomY + 0.014 * S;
    const tailPts = [
        [0, -L.pommelTailLen],
        [L.pommelW * 0.44, -L.pommelTailLen * 0.86],
        [L.pommelW * 0.52, -L.pommelTailLen * 0.52],
        [L.pommelW * 0.34, -L.pommelTailLen * 0.16],
        [L.rGrip * 1.15, 0.012 * S],
        [-L.rGrip * 1.15, 0.012 * S],
        [-L.pommelW * 0.34, -L.pommelTailLen * 0.16],
        [-L.pommelW * 0.52, -L.pommelTailLen * 0.52],
        [-L.pommelW * 0.44, -L.pommelTailLen * 0.86]
    ];
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailPts, 0.044 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const tailMesh = markNamedPart(makeMesh('fork_handle_tail', tailGeo, matSteel));
    tailMesh.position.set(0, tailTopY, 0);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const tailMedallionGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.5);
    const tailMedallion = makeMesh('fork_tail_medallion', tailMedallionGeo, matCore);
    tailMedallion.position.set(0, tailTopY - L.pommelTailLen * 0.54, 0);
    animGroup.add(tailMedallion);
    tailMedallionGeo.dispose();

    const crestMat = makeCanvasDecal('mat_fork_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.64);
        ctx2d.lineTo(w * 0.24, h * 0.36);
        ctx2d.lineTo(w * 0.38, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.62, h * 0.48);
        ctx2d.lineTo(w * 0.76, h * 0.36);
        ctx2d.lineTo(w * 0.72, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.55, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('fork_crest_front', tailMedallion, crestMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fork_crest_back', tailMedallion, crestMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Skinned Pommel Ribbon Tassel
    const pommelBottomY = tailTopY - L.pommelTailLen;
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 14);
    const pommelRing = makeMesh('fork_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('fork_pommel_ribbon', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.015 * S, -0.142 * S, -0.020 * S]
    ], [0.018 * S, 0.026 * S, 0.010 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Layer 2: Sculpted Cutlery Neck Shaft & Collar Ferrules
    const neckBaseY = gripRes.topY - 0.014 * S;
    const neckTopY = neckBaseY + L.neckLen;
    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.32, 0.008 * S],
        [L.rGrip * 1.18, L.neckLen * 0.10],
        [L.rGrip * 0.86, L.neckLen * 0.44],
        [L.rGrip * 0.94, L.neckLen * 0.78],
        [L.rGrip * 1.48, L.neckLen * 0.95],
        [L.rGrip * 1.54, L.neckLen],
        [0, L.neckLen]
    ], 16);
    const neckMesh = markNamedPart(makeMesh('fork_neck_shaft', neckGeo, matSteel));
    neckMesh.position.set(0, neckBaseY, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    for (const [idx, frac] of [0.16, 0.76].entries()) {
        const rBand = (idx === 0 ? L.rGrip * 1.24 : L.rGrip * 1.18);
        const bandGeo = makeLatheProfile([
            [0, -0.016 * S], [rBand, -0.016 * S], [rBand * 1.16, 0], [rBand, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const bandMesh = makeMesh(`fork_neck_collar_${idx + 1}`, bandGeo, matBrass);
        bandMesh.position.set(0, neckBaseY + L.neckLen * frac, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    // Layer 3: Oversized Bolster Guard, Fork Crown & Energy Core
    const bolsterY = neckTopY + 0.016 * S;
    const bolsterHW = L.headW * 0.44;
    const bolsterPts = [
        [-bolsterHW, 0.022 * S], [-bolsterHW * 0.65, -0.028 * S], [0, -0.040 * S],
        [bolsterHW * 0.65, -0.028 * S], [bolsterHW, 0.022 * S], [bolsterHW * 0.82, 0.052 * S],
        [0, 0.044 * S], [-bolsterHW * 0.82, 0.052 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.headThickX * 1.24, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('fork_bolster_guard', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const crownY = bolsterY + 0.036 * S;
    const hw = L.headW * 0.5;
    const crownPts = [
        [-hw * 0.42, -0.012 * S], [hw * 0.42, -0.012 * S],
        [hw * 0.94, L.crownH * 0.42], [hw * 1.02, L.crownH],
        [hw * 0.56, L.crownH * 0.94], [0, L.crownH * 0.86],
        [-hw * 0.56, L.crownH * 0.94], [-hw * 1.02, L.crownH],
        [-hw * 0.94, L.crownH * 0.42]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.headThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.15);
    const crownMesh = markNamedPart(makeMesh('fork_tine_crown', crownGeo, matSteel));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Recessed ornamental bays on both +X and -X faces of the fork crown
    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.020 * S, L.crownH * 0.54, L.headW * 0.48, 0.014 * S, 0.008 * S, 0.004 * S, {
            face: sx > 0 ? '+x' : '-x'
        });
        const bayMesh = makeMesh(`fork_crown_bay_${sx > 0 ? 'f' : 'b'}`, bayGeo, matCore);
        bayMesh.position.set(sx * (L.headThickX * 0.5 + 0.007 * S), crownY + L.crownH * 0.46, 0);
        animGroup.add(bayMesh);
        bayGeo.dispose();
    }

    // Bolster end volute caps & oversized chunky rivets (front and back)
    const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const volGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.96, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.5));
        const volCap = makeMesh(`fork_bolster_cap_${sz > 0 ? 'f' : 'b'}`, volGeo, matCore);
        volCap.position.set(0, bolsterY + 0.024 * S, sz * (bolsterHW - 0.006 * S));
        animGroup.add(volCap);
        volGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`fork_bolster_rivet_${sx > 0 ? 'p' : 'n'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.headThickX * 0.62), bolsterY + 0.006 * S, sz * (bolsterHW * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Energy Core Pivot mounted in bolster heart
    const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`fork_core_bezel_${sx > 0 ? 'f' : 'b'}`, bezelGeo, matCore);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.headThickX * 0.60), bolsterY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('fork_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 4: Curved Sculpted Fork Tines (3 or 4 tines based on tineCount structure knob)
    const tineProfile = [
        [0.54, 0], [0.24, 0.52], [-0.24, 0.52], [-0.54, 0], [-0.24, -0.52], [0.24, -0.52]
    ];
    const tineRootY = crownY + L.crownH * 0.86;
    const outerZ = hw * 0.82;
    let maxTipY = tineRootY + L.tineLen;

    for (let i = 0; i < L.tineNum; i++) {
        const u = L.tineNum === 1 ? 0 : (i / (L.tineNum - 1)) * 2 - 1;
        const zRoot = u * outerZ * 0.90;
        const zTip = u * outerZ;
        const isCenter = Math.abs(u) < 0.35;
        const curLen = L.tineLen * (L.tineNum === 3 && isCenter ? 1.10 : isCenter ? 1.03 : 0.96);
        const scoopX = (isCenter ? 0.032 : 0.024) * S;

        const tinePath = [
            [0, -0.028 * S, zRoot],
            [-0.016 * S, curLen * 0.28, zRoot + (zTip - zRoot) * 0.65],
            [-0.004 * S, curLen * 0.66, zTip],
            [scoopX, curLen, zTip]
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeLoftSurface(tinePath, [
            { t: 0.00, profile: tineProfile, scaleX: L.rTineBase * 1.24, scaleY: L.rTineBase * 1.32 },
            { t: 0.28, profile: tineProfile, scaleX: L.rTineBase * 0.96, scaleY: L.rTineBase * 1.04 },
            { t: 0.72, profile: tineProfile, scaleX: L.rTineBase * 0.72, scaleY: L.rTineBase * 0.78 },
            { t: 0.93, profile: tineProfile, scaleX: L.rTineTip * 1.35, scaleY: L.rTineTip * 1.35 },
            { t: 1.00, profile: tineProfile, scaleX: L.rTineTip * 0.28, scaleY: L.rTineTip * 0.28 }
        ], { tubularSeg: 14, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }), 0.15);

        const tineMesh = markNamedPart(makeMesh(`fork_tine_${i + 1}`, tineGeo, matSteel));
        tineMesh.position.set(0, tineRootY, 0);
        animGroup.add(tineMesh);
        tineGeo.dispose();

        const collarGeo = makeRoundedBox(L.headThickX * 0.92, 0.026 * S, L.rTineBase * 2.15, 0.007 * S, 2, 2.4);
        const collarMesh = makeMesh(`fork_tine_collar_${i + 1}`, collarGeo, matBrass);
        collarMesh.position.set(-0.003 * S, tineRootY + 0.004 * S, zRoot);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        if (tineRootY + curLen > maxTipY) maxTipY = tineRootY + curLen;
    }

    // Reinforcing ornamental cross-bar on 4-tine banquet mode
    if (L.tineNum === 4) {
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, outerZ * 1.92, 0.006 * S, 2, 2.4));
        const barMesh = markNamedPart(makeMesh('fork_tine_brace_bar', barGeo, matBrass));
        barMesh.position.set(-0.014 * S, tineRootY + L.tineLen * 0.26, 0);
        animGroup.add(barMesh);
        barGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, maxTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_giant_fork_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}