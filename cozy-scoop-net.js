// Asset: cozy_scoop_net | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Vinyl Chibi Scoop Net: wrapped grip, bamboo/oak shaft, brass yoke + lure core, teardrop hoop & woven pouch.

export const meta = {
    id: 'cozy_scoop_net',
    name: 'Cozy Artisan Scoop Net',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['tool', 'scoop_net', 'fishing', 'bug_catching', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_oak', options: ['meadow_oak', 'harbor_navy', 'coral_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.06 },
        hoopWidth: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.52, step: 0.04 },
        hasWristLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Oak Net', values: { colorway: 'meadow_oak', accentColor: '', handleLength: 0.62, hoopWidth: 0.40, hasWristLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Creek Dipper', values: { colorway: 'coral_bamboo', accentColor: '', handleLength: 0.44, hoopWidth: 0.30, hasWristLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Harbor Landing Net', values: { colorway: 'harbor_navy', accentColor: '', handleLength: 0.84, hoopWidth: 0.52, hasWristLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Night Net', values: { colorway: 'harbor_navy', accentColor: '#00E5FF', handleLength: 0.68, hoopWidth: 0.42, hasWristLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Butterfly Net', values: { colorway: 'coral_bamboo', accentColor: '#FF9E2C', handleLength: 0.50, hoopWidth: 0.48, hasWristLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_fishing_rod', 'wicker_creel_basket', 'wooden_tackle_box', 'harbor_pier_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeFaceted, makeSmoothBlob,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_oak', 'harbor_navy', 'coral_bamboo'], 'meadow_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.42, 0.86, 0.62);
    const hoopWidth = clamp(options.hoopWidth, 0.30, 0.52, 0.40);
    const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, hoopWidth, hasWristLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        meadow_oak: { wood: '#9C6B3F', hoop: '#7C512B', brass: '#D4A24C', iron: '#3A414A', grip: '#5A3A22', cord: '#E8DCC4', lanyard: '#3B8C5A', glow: '#FF9E2C' },
        harbor_navy: { wood: '#6E4726', hoop: '#355070', brass: '#C9A24B', iron: '#2E3440', grip: '#2C3A4E', cord: '#DCE4EC', lanyard: '#2F6FD6', glow: '#00E5FF' },
        coral_bamboo: { wood: '#C89B58', hoop: '#B56E3B', brass: '#D9A74A', iron: '#434A54', grip: '#7B3E2E', cord: '#FFF3DC', lanyard: '#D64F5E', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLenVal = 0.24 * S;
    const yokeYVal = handleLength * S;
    const hoopRxVal = hoopWidth * 0.5 * S;
    const hoopRyVal = hoopWidth * 0.62 * S;
    const yokeTopYVal = yokeYVal + 0.048 * S;
    const hoopCenterYVal = yokeTopYVal + hoopRyVal;

    const L = strictLayout({
        S,
        gripLen: gripLenVal,
        rGrip: 0.024 * S,
        rShaft: 0.017 * S,
        yokeY: yokeYVal,
        yokeTopY: yokeTopYVal,
        yokeW: 0.135 * S,
        yokeThickZ: 0.042 * S,
        hoopRx: hoopRxVal,
        hoopRy: hoopRyVal,
        hoopCenterY: hoopCenterYVal,
        hoopTopY: hoopCenterYVal + hoopRyVal,
        rHoop: 0.0145 * S,
        netDepth: hoopWidth * 0.80 * S,
        rCord: 0.0046 * S,
        offhandY: (0.14 + (handleLength - 0.14) * 0.52) * S
    });

    const matWood = makeMat('mat_net_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matHoop = makeMat('mat_net_hoop', 'wood_natural', { color: pal.hoop, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_net_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_net_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_net_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matCord = makeMat('mat_net_cord', 'cloth_accent', { color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matLanyard = makeMat('mat_net_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_net_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_net_wood) matByName.mat_net_wood.color.set(p.wood);
        if (matByName.mat_net_hoop) matByName.mat_net_hoop.color.set(p.hoop);
        if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
        if (matByName.mat_net_grip) matByName.mat_net_grip.color.set(p.grip);
        if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
        if (matByName.mat_net_lanyard) matByName.mat_net_lanyard.color.set(p.lanyard);
        if (matByName.mat_net_gem) {
            matByName.mat_net_gem.color.set(g);
            setDayEmissive(matByName.mat_net_gem, g, 0.30);
            setNightEmissive(matByName.mat_net_gem, g, 1.55);
        }
    });

    // 1. Sculpted Ergonomic Grip & Pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Tapered Bamboo/Oak Shaft with Turned Node Rings & Collars
    const shaftY0 = gripRes.topY - 0.015 * S;
    const shaftY1 = L.yokeY + 0.018 * S;
    const shaftSpan = Math.max(0.10 * S, shaftY1 - shaftY0);
    const shaftPairs = [
        [0, shaftY0],
        [L.rShaft * 1.12, shaftY0],
        [L.rShaft * 1.06, shaftY0 + shaftSpan * 0.25],
        [L.rShaft * 1.18, shaftY0 + shaftSpan * 0.30],
        [L.rShaft * 1.02, shaftY0 + shaftSpan * 0.35],
        [L.rShaft * 0.98, shaftY0 + shaftSpan * 0.65],
        [L.rShaft * 1.12, shaftY0 + shaftSpan * 0.70],
        [L.rShaft * 0.96, shaftY0 + shaftSpan * 0.75],
        [L.rShaft * 1.04, shaftY1],
        [0, shaftY1]
    ];
    const shaftGeo = makeLatheProfile(shaftPairs, 14);
    const shaftMesh = markNamedPart(makeMesh('net_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleY = shaftY0 + shaftSpan * 0.50;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaft * 1.24, -0.024 * S], [L.rShaft * 1.32, -0.016 * S],
        [L.rShaft * 1.32, 0.016 * S], [L.rShaft * 1.24, 0.024 * S], [0, 0.024 * S]
    ], 14), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('net_mid_ferrule', ferruleGeo, matBrass));
    ferruleMesh.position.set(0, ferruleY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const stopCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.20, -0.022 * S], [L.rShaft * 1.38, -0.008 * S],
        [L.rShaft * 1.38, 0.008 * S], [L.rShaft * 1.18, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const stopCollar = makeMesh('net_offhand_collar', stopCollarGeo, matGrip);
    stopCollar.position.set(0, L.offhandY, 0);
    animGroup.add(stopCollar);
    stopCollarGeo.dispose();

    const rRivet = 0.0065 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const riv = makeMesh(`shaft_ferrule_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        riv.position.set(0, ferruleY, sz * (L.rShaft * 1.30));
        animGroup.add(riv);
    }

    // 3. Sculpted Brass V-Yoke Spreader Block, Ferrules, Badge Decal & Firefly Core Pivot
    const hyw = L.yokeW * 0.5;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.036 * S],
        [0.026 * S, -0.036 * S],
        [hyw * 0.88, 0.022 * S],
        [hyw, 0.056 * S],
        [hyw * 0.52, 0.068 * S],
        [0, 0.038 * S],
        [-hyw * 0.52, 0.068 * S],
        [-hyw, 0.056 * S],
        [-hyw * 0.88, 0.022 * S]
    ], L.yokeThickZ, 0.009 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('net_brass_yoke', yokeGeo, matBrass));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rHoop * 1.32, -0.022 * S], [L.rHoop * 1.44, 0.006 * S],
        [L.rHoop * 1.34, 0.034 * S], [0, 0.034 * S]
    ], 12), 0.12);
    for (const sx of [-1, 1]) {
        const sleeve = makeMesh(`yoke_hoop_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matIron);
        sleeve.position.set(sx * (hyw * 0.72), L.yokeY + 0.044 * S, 0);
        sleeve.rotation.z = -sx * 0.44;
        animGroup.add(sleeve);
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            riv.position.set(sx * (hyw * 0.56), L.yokeY + 0.028 * S, sz * (L.yokeThickZ * 0.50));
            animGroup.add(riv);
        }
    }
    sleeveGeo.dispose();
    rivetGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.014 * S, 0.010 * S, 2, 2.5));
    const badgePlate = markNamedPart(makeMesh('yoke_badge_plate', badgeGeo, matIron));
    badgePlate.position.set(0, L.yokeY - 0.004 * S, L.yokeThickZ * 0.48);
    animGroup.add(badgePlate);
    badgeGeo.dispose();

    const badgeDecalMat = makeCanvasDecal('mat_net_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.37, h * 0.36, w * 0.50, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.63, h * 0.76, w * 0.76, h * 0.56);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COZY', w * 0.5, h * 0.32, w * 0.58);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('yoke_badge_decal', badgePlate, badgeDecalMat, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yokeY + 0.036 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 6, 12);
    const coreBezel = makeMesh('yoke_core_bezel', bezelGeo, matBrass);
    animGroup.add(coreBezel);
    coreBezel.position.set(0, L.yokeY + 0.036 * S, 0);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    corePivot.add(makeMesh('yoke_lure_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Bentwood Teardrop Hoop, Front Scoop Bumper & Leather Rim Lashings
    const evalTeardropXY = (theta) => {
        const yNorm = -Math.cos(theta);
        const uH = (yNorm + 1) * 0.5;
        const pinch = 0.34 + 0.66 * Math.pow(uH, 0.54);
        return [
            Math.sin(theta) * L.hoopRx * pinch,
            L.hoopCenterY + yNorm * L.hoopRy
        ];
    };

    const hoopPts = [[0.022 * S, L.yokeY + 0.018 * S, 0]];
    const hoopSteps = 26;
    const tStart = 0.11 * Math.PI;
    const tEnd = 1.89 * Math.PI;
    for (let i = 0; i <= hoopSteps; i++) {
        const th = tStart + (tEnd - tStart) * (i / hoopSteps);
        const [hx, hy] = evalTeardropXY(th);
        hoopPts.push([hx, hy, 0]);
    }
    hoopPts.push([-0.022 * S, L.yokeY + 0.018 * S, 0]);

    const hoopGeo = makeTaperedTube(hoopPts, L.rHoop, 36, 10, { profile: 'round', capEnds: true });
    const hoopMesh = markNamedPart(makeMesh('net_hoop_frame', hoopGeo, matHoop));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const bumperPts = [];
    for (let i = 0; i <= 10; i++) {
        const th = 0.78 * Math.PI + 0.44 * Math.PI * (i / 10);
        const [bx, by] = evalTeardropXY(th);
        bumperPts.push([bx, by + 0.002 * S, 0.003 * S]);
    }
    const bumperGeo = bakeConvexEdgeHighlight(makeTaperedTube(bumperPts, [
        L.rHoop * 1.15, L.rHoop * 1.38, L.rHoop * 1.42, L.rHoop * 1.38, L.rHoop * 1.15
    ], 14, 10, { profile: 'round', capEnds: true }), 0.12);
    const bumperMesh = markNamedPart(makeMesh('net_nose_bumper', bumperGeo, matIron));
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const lashGeo = new THREE.TorusGeometry(L.rHoop * 1.18, 0.0042 * S, 6, 10);
    const lashAngles = [0.24, 0.46, 0.68, 0.90, 1.10, 1.32, 1.54, 1.76];
    for (let i = 0; i < lashAngles.length; i++) {
        const th = lashAngles[i] * Math.PI;
        const [lx, ly] = evalTeardropXY(th);
        const [lx2, ly2] = evalTeardropXY(th + 0.04);
        const lash = makeMesh(`net_rim_lashing_${i + 1}`, lashGeo, matGrip);
        lash.position.set(lx, ly, 0);
        lash.rotation.set(Math.PI * 0.5, 0, Math.atan2(ly2 - ly, lx2 - lx) - Math.PI * 0.5);
        animGroup.add(lash);
    }
    lashGeo.dispose();

    // 5. Sculpted Billowing Woven Net Pouch (-Z) + 3D Structural Cord Ribs & Bottom Knot
    const ringSegs = 20;
    const baseProfile = [];
    for (let i = 0; i < ringSegs; i++) {
        const th = (i / ringSegs) * Math.PI * 2;
        const [px, py] = evalTeardropXY(th);
        baseProfile.push([px, py - L.hoopCenterY]);
    }

    const pouchPath = [
        [0, L.hoopCenterY, -0.002 * S],
        [0, L.hoopCenterY - 0.006 * S, -L.netDepth * 0.24],
        [0, L.hoopCenterY - 0.020 * S, -L.netDepth * 0.52],
        [0, L.hoopCenterY - 0.038 * S, -L.netDepth * 0.78],
        [0, L.hoopCenterY - 0.050 * S, -L.netDepth * 0.94],
        [0, L.hoopCenterY - 0.055 * S, -L.netDepth]
    ];
    const pouchScales = [0.96, 0.91, 0.76, 0.48, 0.20, 0.04];
    const pouchStations = pouchScales.map((sc, idx) => ({
        t: idx / (pouchScales.length - 1),
        profile: baseProfile,
        scaleX: sc,
        scaleY: sc
    }));

    const netMeshMat = makeCanvasDecal('mat_net_mesh', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cord;
        ctx2d.lineWidth = 10;
        const step = 48;
        for (let x = -h; x < w + h; x += step) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + h, h);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(x + h, 0);
            ctx2d.lineTo(x, h);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.cord;
        for (let y = 0; y <= h; y += step * 0.5) {
            for (let x = 0; x <= w; x += step * 0.5) {
                ctx2d.beginPath();
                ctx2d.arc(x, y, 6, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, alphaTest: 0.35, transparent: false, doubleSide: true });

    const pouchGeo = makeLoftSurface(pouchPath, pouchStations, {
        tubularSeg: 14, radialSeg: ringSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const pouchMesh = markNamedPart(makeMesh('net_woven_pouch', pouchGeo, netMeshMat, false));
    pouchMesh.receiveShadow = false;
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const ribAngles = [0.26, 0.56, 0.86, 1.14, 1.44, 1.74];
    for (let r = 0; r < ribAngles.length; r++) {
        const [rx0, ry0] = evalTeardropXY(ribAngles[r] * Math.PI);
        const relY = ry0 - L.hoopCenterY;
        const ribPts = pouchPath.map((pt, idx) => [
            pt[0] + rx0 * pouchScales[idx],
            pt[1] + relY * pouchScales[idx],
            pt[2]
        ]);
        const ribGeo = makeTaperedTube(ribPts, [L.rCord * 1.15, L.rCord, L.rCord * 0.90], 10, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`net_cord_rib_${r + 1}`, ribGeo, matCord));
        ribGeo.dispose();
    }

    for (const [ringIdx, stationIdx] of [[1, 2], [2, 3]]) {
        const cPt = pouchPath[stationIdx];
        const sc = pouchScales[stationIdx];
        const loopPts = [];
        for (let i = 0; i < 18; i++) {
            const th = (i / 18) * Math.PI * 2;
            const [lx, ly] = evalTeardropXY(th);
            loopPts.push([cPt[0] + lx * sc, cPt[1] + (ly - L.hoopCenterY) * sc, cPt[2]]);
        }
        const loopGeo = makeTaperedTube(loopPts, L.rCord * 1.1, 20, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`net_cord_ring_${ringIdx}`, loopGeo, matCord));
        loopGeo.dispose();
    }

    const knotApex = pouchPath[pouchPath.length - 1];
    const knotGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.15 });
    const knotMesh = markNamedPart(makeMesh('net_pouch_knot', knotGeo, matCord));
    knotMesh.position.set(knotApex[0], knotApex[1], knotApex[2]);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // 6. Optional Pommel Swivel Ring, Skinned Braided Wrist Lanyard & Float Bead
    if (hasWristLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('net_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('net_wrist_lanyard', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.010 * S],
            [0.016 * S, -0.132 * S, -0.014 * S]
        ], [0.012 * S, 0.015 * S, 0.009 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.34
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const rBead = 0.016 * S;
        const beadGeo = makeLatheProfile([
            [0, -0.018 * S], [rBead * 0.72, -0.014 * S], [rBead, 0], [rBead * 0.72, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const floatBead = makeMesh('net_lanyard_bead', beadGeo, matWood);
        floatBead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(floatBead);
        beadGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.hoopTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scoop_net_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}