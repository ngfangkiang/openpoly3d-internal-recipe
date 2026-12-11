// Asset: tactical_paracord_coil | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright bundled 550-paracord hank with Cordura keeper cuff, MOLLE buckle, whipped ends, and optional carabiner + chem-light kit.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Socket: pickup_center

export const meta = {
    id: 'tactical_paracord_coil',
    name: 'Tactical Paracord Coil',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'survival_utility', 'crafting_material'],
    sceneTags: ['paracord', 'rope', 'tactical', 'survival', 'loot', 'pickup', 'carabiner', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'od_green', options: ['od_green', 'coyote_tan', 'midnight_ops', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilLayers: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasCarabinerKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field OD-Green Hank', values: { colorway: 'od_green', accentColor: '', coilLayers: 5, hasCarabinerKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coyote Pack', values: { colorway: 'coyote_tan', accentColor: '', coilLayers: 3, hasCarabinerKit: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy 100ft Tactical Coil', values: { colorway: 'od_green', accentColor: '', coilLayers: 7, hasCarabinerKit: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night-Ops Chem-Light Rig', values: { colorway: 'midnight_ops', accentColor: '#00E5FF', coilLayers: 5, hasCarabinerKit: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'High-Vis Rescue Hank', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', coilLayers: 6, hasCarabinerKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_first_aid_pouch', 'survival_compass_case', 'military_canteen_flask', 'folding_utility_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['od_green', 'coyote_tan', 'midnight_ops', 'rescue_orange'], 'od_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilLayers = clampInt(options.coilLayers, 3, 7, 5);
    const hasCarabinerKit = options.hasCarabinerKit !== undefined ? Boolean(options.hasCarabinerKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coilLayers, hasCarabinerKit, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        od_green: { cord: '#4E6340', tracer: '#36442C', webbing: '#3B4634', polymer: '#2D3238', metal: '#5C6672', brass: '#D4A24C', glow: '#39FF6A' },
        coyote_tan: { cord: '#9E825E', tracer: '#6E563B', webbing: '#7B6345', polymer: '#36322D', metal: '#6A717A', brass: '#D4A24C', glow: '#FF9E2C' },
        midnight_ops: { cord: '#343C47', tracer: '#20262E', webbing: '#262C35', polymer: '#1E232A', metal: '#728090', brass: '#B8C4D0', glow: '#00E5FF' },
        rescue_orange: { cord: '#D95D2B', tracer: '#403934', webbing: '#333840', polymer: '#252930', metal: '#8C97A4', brass: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.od_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const PACK_OFFSETS = {
        3: [[-0.58, 0.0], [0.42, -0.58], [0.42, 0.58]],
        4: [[-0.56, -0.54], [-0.56, 0.54], [0.56, -0.54], [0.56, 0.54]],
        5: [[0.0, 0.0], [-0.68, -0.56], [-0.68, 0.56], [0.68, -0.56], [0.68, 0.56]],
        6: [[-0.76, -0.56], [-0.76, 0.56], [0.0, -0.62], [0.0, 0.62], [0.76, -0.56], [0.76, 0.56]],
        7: [[0.0, 0.0], [-0.80, -0.56], [-0.80, 0.56], [0.0, -0.92], [0.0, 0.92], [0.80, -0.56], [0.80, 0.56]]
    };
    const strandPack = PACK_OFFSETS[coilLayers] || PACK_OFFSETS[5];
    let maxAbsDr = 0;
    let maxAbsDz = 0;
    for (const [dr, dz] of strandPack) {
        if (Math.abs(dr) > maxAbsDr) maxAbsDr = Math.abs(dr);
        if (Math.abs(dz) > maxAbsDz) maxAbsDz = Math.abs(dz);
    }

    const rCord = 0.0155 * S;
    const rStep = rCord * 1.56;
    const bundleHalfR = maxAbsDr * rStep + rCord;
    const bundleHalfZ = maxAbsDz * rStep + rCord;
    const coilRx = 0.098 * S;
    const coilRy = 0.128 * S;
    const cuffH = bundleHalfR * 2.0 + 0.018 * S;
    const cuffD = bundleHalfZ * 2.0 + 0.022 * S;
    const cuffW = 0.118 * S;
    const yBotCenter = cuffH * 0.5;
    const coilCenterY = yBotCenter + coilRy;
    const yTopCenter = coilCenterY + coilRy;

    const L = strictLayout({
        S, coilLayers, hasCarabinerKit,
        rCord, rStep, bundleHalfR, bundleHalfZ,
        coilRx, coilRy, cuffW, cuffH, cuffD,
        yBotCenter, coilCenterY, yTopCenter,
        topCuffW: 0.072 * S,
        topCuffH: bundleHalfR * 2.0 + 0.016 * S,
        topCuffD: bundleHalfZ * 2.0 + 0.018 * S,
        rCarabinerBar: 0.0095 * S,
        rChem: 0.0135 * S,
        chemH: 0.145 * S
    });

    const matCord = makeMat('mat_cord_primary', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02,
        microKind: 'woven_basket', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTracer = makeMat('mat_cord_tracer', 'secondary_trim', {
        color: pal.tracer, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWebbing = makeMat('mat_webbing_cuff', 'primary_surface', {
        color: pal.webbing, roughness: 0.76, metalness: 0.03,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matPolymer = makeMat('mat_tactical_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.46, metalness: 0.06,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_carabiner_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChemGlass = makeMat('mat_chemlight_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matChemCore = makeMat('mat_chemlight_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_paracord_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 12;
        ctx.fillStyle = '#252B24';
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 18);
        ctx.fill();
        ctx.strokeStyle = '#C9B37E';
        ctx.lineWidth = 6;
        ctx.setLineDash([14, 8]);
        ctx.strokeRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2);
        ctx.setLineDash([]);
        ctx.fillStyle = '#E8D5A3';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('550-III', 42, h * 0.38, w * 0.56);
        ctx.fillStyle = '#A8B89A';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('7-STRAND · 100FT', 42, h * 0.70, w * 0.62);
        ctx.fillStyle = '#D4A24C';
        for (let b = 0; b < 5; b++) {
            const bw = b % 2 === 0 ? 12 : 6;
            ctx.fillRect(w - 118 + b * 18, h * 0.24, bw, h * 0.52);
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.od_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cord_primary) matByName.mat_cord_primary.color.set(p.cord);
        if (matByName.mat_cord_tracer) matByName.mat_cord_tracer.color.set(p.tracer);
        if (matByName.mat_webbing_cuff) matByName.mat_webbing_cuff.color.set(p.webbing);
        if (matByName.mat_tactical_polymer) matByName.mat_tactical_polymer.color.set(p.polymer);
        if (matByName.mat_carabiner_metal) matByName.mat_carabiner_metal.color.set(p.metal);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_chemlight_core) {
            matByName.mat_chemlight_core.color.set(g);
            setDayEmissive(matByName.mat_chemlight_core, g, 0.28);
            setNightEmissive(matByName.mat_chemlight_core, g, 1.45);
        }
    });

    // 1. Primary Mass: Multi-Strand Wound 550-Paracord Loops
    const evalOvalPoint = (theta, rx, ry, zOff, wavePhase) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const sq = 0.86;
        const x = Math.sign(c) * Math.pow(Math.abs(c), sq) * rx;
        const y = L.coilCenterY + Math.sign(s) * Math.pow(Math.abs(s), sq) * ry;
        const z = zOff + Math.sin(theta * 3.0 + wavePhase) * 0.0022 * S;
        return [x, y, z];
    };

    for (let i = 0; i < strandPack.length; i++) {
        const [dr, dz] = strandPack[i];
        const rx = L.coilRx + dr * L.rStep;
        const ry = L.coilRy + dr * L.rStep;
        const zOff = dz * L.rStep;
        const phase = i * 1.15 + (rand() - 0.5) * 0.3;
        const pts = [];
        const samples = 28;
        for (let k = 0; k < samples; k++) {
            const th = (k / samples) * Math.PI * 2;
            pts.push(evalOvalPoint(th, rx, ry, zOff, phase));
        }
        const strandR = L.rCord * (i === 0 ? 1.04 : 0.98);
        const strandMat = (i === strandPack.length - 1 && coilLayers >= 5) ? matTracer : matCord;
        const loopGeo = makeTaperedTube(pts, strandR, 28, 8, { profile: 'round', closed: true });
        const loopMesh = makeMesh(`paracord_strand_${i + 1}`, loopGeo, strandMat);
        animGroup.add(i === 0 ? markNamedPart(loopMesh) : loopMesh);
        loopGeo.dispose();
    }

    // 2. Secondary Mass: Bottom Cordura Keeper Cuff, Spec Patch & Rear MOLLE Snap
    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffW, L.cuffH, L.cuffD, 0.012 * S, 2, 2.35));
    const cuffMesh = markNamedPart(makeMesh('coil_bottom_cuff', cuffGeo, matWebbing));
    cuffMesh.position.set(0, L.yBotCenter, 0);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    for (const [idx, xSign] of [-1, 1].entries()) {
        const trimGeo = makeRoundedBox(0.012 * S, L.cuffH + 0.006 * S, L.cuffD + 0.006 * S, 0.004 * S, 1, 2.2);
        const trimMesh = makeMesh(`coil_cuff_binding_${idx + 1}`, trimGeo, matTracer);
        trimMesh.position.set(xSign * (L.cuffW * 0.5 - 0.006 * S), L.yBotCenter, 0);
        animGroup.add(trimMesh);
        trimGeo.dispose();
    }

    mountSurfaceDecal('coil_spec_patch', cuffMesh, matSpecDecal, [L.cuffW * 0.78, L.cuffH * 0.62], {
        face: '+z', surfaceOffset: 0.0045 * S
    });

    const molleTabGeo = makeRoundedBox(0.044 * S, L.cuffH * 0.86, 0.014 * S, 0.004 * S, 1, 2.3);
    const molleTab = makeMesh('coil_rear_molle_tab', molleTabGeo, matTracer);
    molleTab.position.set(0, L.yBotCenter, -(L.cuffD * 0.5 + 0.002 * S));
    animGroup.add(molleTab);
    molleTabGeo.dispose();

    const snapStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.012 * S, 0.004 * S], [0.008 * S, 0.008 * S], [0, 0.008 * S]
    ], 12));
    const snapStud = makeMesh('coil_rear_snap_stud', snapStudGeo, matBrass);
    snapStud.rotation.x = -Math.PI * 0.5;
    snapStud.position.set(0, L.yBotCenter + L.cuffH * 0.16, -(L.cuffD * 0.5 + 0.007 * S));
    animGroup.add(snapStud);
    snapStudGeo.dispose();

    // 3. Top Webbing Keeper Cuff, Hanger Loop & Brass Rivets
    const topCuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topCuffW, L.topCuffH, L.topCuffD, 0.010 * S, 2, 2.35));
    const topCuffMesh = markNamedPart(makeMesh('coil_top_cuff', topCuffGeo, matWebbing));
    topCuffMesh.position.set(0, L.yTopCenter, 0);
    animGroup.add(topCuffMesh);
    topCuffGeo.dispose();

    const yLoopBase = L.yTopCenter + L.topCuffH * 0.5 - 0.008 * S;
    const yLoopPeak = yLoopBase + 0.046 * S;
    const hangerPts = [
        [-0.018 * S, yLoopBase, 0],
        [-0.020 * S, yLoopBase + 0.026 * S, 0],
        [-0.011 * S, yLoopPeak, 0],
        [0.011 * S, yLoopPeak, 0],
        [0.020 * S, yLoopBase + 0.026 * S, 0],
        [0.018 * S, yLoopBase, 0]
    ];
    const hangerGeo = makeTaperedTube(hangerPts, 0.0075 * S, 16, 6, { profile: 'strap', aspect: 1.6, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('coil_top_hanger_loop', hangerGeo, matTracer)));
    hangerGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, zSign] of [-1, 1].entries()) {
        const riv = makeMesh(`coil_top_rivet_${idx + 1}`, rivetGeo, matBrass);
        riv.position.set(0, L.yTopCenter + L.topCuffH * 0.12, zSign * (L.topCuffD * 0.5 + 0.001 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Right-Flank Compression Strap, Side-Release Buckle & Whipped Bitter Ends
    const xRightMid = L.coilRx;
    const rStrapW = L.bundleHalfR * 2.0 + 0.014 * S;
    const rStrapD = L.bundleHalfZ * 2.0 + 0.016 * S;
    const sideStrapGeo = makeRoundedBox(rStrapW, 0.040 * S, rStrapD, 0.008 * S, 2, 2.3);
    const sideStrap = makeMesh('coil_side_strap_r', sideStrapGeo, matWebbing);
    sideStrap.position.set(xRightMid, L.coilCenterY + 0.012 * S, 0);
    animGroup.add(sideStrap);
    sideStrapGeo.dispose();

    const xBuckle = xRightMid + rStrapW * 0.5 + 0.006 * S;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.052 * S, 0.044 * S, 0.005 * S, 2, 2.5));
    const buckleMesh = markNamedPart(makeMesh('coil_side_buckle', buckleGeo, matPolymer));
    buckleMesh.position.set(xBuckle, L.coilCenterY + 0.012 * S, 0);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    for (const [idx, zSign] of [-1, 1].entries()) {
        const tabGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.3);
        const tab = makeMesh(`coil_buckle_tab_${idx + 1}`, tabGeo, matPolymer);
        tab.position.set(xBuckle + 0.004 * S, L.coilCenterY + 0.012 * S, zSign * 0.023 * S);
        animGroup.add(tab);
        tabGeo.dispose();
    }

    const end1Pts = [
        [xRightMid - 0.005 * S, L.coilCenterY - 0.036 * S, L.bundleHalfZ * 0.4],
        [xRightMid + 0.018 * S, L.coilCenterY - 0.068 * S, L.bundleHalfZ * 0.85],
        [xRightMid + 0.010 * S, L.coilCenterY - 0.102 * S, L.bundleHalfZ * 0.92]
    ];
    const end2Pts = [
        [xRightMid - 0.006 * S, L.coilCenterY - 0.044 * S, -L.bundleHalfZ * 0.25],
        [xRightMid + 0.026 * S, L.coilCenterY - 0.072 * S, L.bundleHalfZ * 0.52],
        [xRightMid + 0.028 * S, L.coilCenterY - 0.106 * S, L.bundleHalfZ * 0.62]
    ];
    for (const [idx, ePts] of [end1Pts, end2Pts].entries()) {
        const endGeo = makeTaperedTube(ePts, L.rCord * 0.86, 12, 8, { profile: 'round' });
        animGroup.add(makeMesh(`coil_bitter_end_${idx + 1}`, endGeo, idx === 0 ? matCord : matTracer));
        endGeo.dispose();

        const tip = ePts[ePts.length - 1];
        const shrinkGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rCord * 0.96, -0.012 * S], [L.rCord * 0.96, 0.012 * S], [0, 0.014 * S]
        ], 10);
        const shrink = makeMesh(`coil_heatshrink_${idx + 1}`, shrinkGeo, matPolymer);
        shrink.position.set(tip[0], tip[1], tip[2]);
        shrink.rotation.z = idx === 0 ? -0.18 : 0.12;
        animGroup.add(shrink);
        shrinkGeo.dispose();
    }

    const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [0.016 * S, -0.015 * S], [0.019 * S, 0], [0.016 * S, 0.015 * S], [0, 0.015 * S]
    ], 12));
    const toggleMesh = markNamedPart(makeMesh('coil_cordlock_toggle', toggleGeo, matPolymer));
    toggleMesh.position.set(xRightMid + 0.021 * S, L.coilCenterY - 0.070 * S, L.bundleHalfZ * 0.72);
    toggleMesh.rotation.set(0.18, 0.25, -0.12);
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    const toggleBtnGeo = makeLatheProfile([
        [0, 0.014 * S], [0.010 * S, 0.014 * S], [0.010 * S, 0.024 * S], [0, 0.025 * S]
    ], 10);
    const toggleBtn = makeMesh('coil_cordlock_button', toggleBtnGeo, matBrass);
    toggleBtn.position.copy(toggleMesh.position);
    toggleBtn.rotation.copy(toggleMesh.rotation);
    animGroup.add(toggleBtn);
    toggleBtnGeo.dispose();

    // 5. Left-Flank Tension Strap & Triglide
    const xLeftMid = -L.coilRx;
    const leftStrapGeo = makeRoundedBox(rStrapW, 0.044 * S, rStrapD, 0.008 * S, 2, 2.3);
    const leftStrap = makeMesh('coil_side_strap_l', leftStrapGeo, matWebbing);
    leftStrap.position.set(xLeftMid, L.coilCenterY, 0);
    animGroup.add(leftStrap);
    leftStrapGeo.dispose();

    const triglideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.052 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    const triglide = makeMesh('coil_triglide_l', triglideGeo, matPolymer);
    triglide.position.set(xLeftMid - rStrapW * 0.5 - 0.002 * S, L.coilCenterY, 0);
    animGroup.add(triglide);
    triglideGeo.dispose();

    // 6. Structure Toggle: Tactical Locking Carabiner & Elastic-Mounted Mini Chem-Light
    if (hasCarabinerKit) {
        const yCaraBot = yLoopPeak - 0.016 * S;
        const caraH = 0.092 * S;
        const caraW = 0.056 * S;
        const caraTilt = 0.10;
        const caraPivotX = 0.004 * S;

        const rotCara = (lx, ly, lz) => {
            const c = Math.cos(caraTilt);
            const s = Math.sin(caraTilt);
            return [caraPivotX + lx * c - ly * s, yCaraBot + lx * s + ly * c, lz];
        };

        const caraPts = [
            rotCara(-caraW * 0.42, 0.0, 0),
            rotCara(-caraW * 0.50, caraH * 0.25, 0),
            rotCara(-caraW * 0.48, caraH * 0.78, 0),
            rotCara(-caraW * 0.24, caraH * 0.98, 0),
            rotCara(caraW * 0.22, caraH * 0.96, 0),
            rotCara(caraW * 0.42, caraH * 0.78, 0),
            rotCara(caraW * 0.34, caraH * 0.06, 0),
            rotCara(0.0, -0.004 * S, 0)
        ];
        const caraGeo = bakeConvexEdgeHighlight(makeTaperedTube(caraPts, L.rCarabinerBar, 26, 8, { profile: 'round', closed: true }));
        animGroup.add(markNamedPart(makeMesh('carabiner_d_frame', caraGeo, matMetal)));
        caraGeo.dispose();

        const sleeveCenter = rotCara(caraW * 0.38, caraH * 0.44, 0);
        const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [L.rCarabinerBar * 1.48, -0.018 * S], [L.rCarabinerBar * 1.56, 0],
            [L.rCarabinerBar * 1.48, 0.018 * S], [0, 0.018 * S]
        ], 12));
        const sleeveMesh = markNamedPart(makeMesh('carabiner_lock_sleeve', sleeveGeo, matBrass));
        sleeveMesh.position.set(sleeveCenter[0], sleeveCenter[1], sleeveCenter[2]);
        sleeveMesh.rotation.z = caraTilt - 0.10;
        animGroup.add(sleeveMesh);
        sleeveGeo.dispose();

        const pinPos = rotCara(caraW * 0.34, caraH * 0.14, 0);
        const pinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const pinMesh = makeMesh('carabiner_gate_pin', pinGeo, matPolymer);
        pinMesh.position.set(pinPos[0], pinPos[1], pinPos[2] + L.rCarabinerBar * 0.75);
        animGroup.add(pinMesh);
        pinGeo.dispose();

        // Mini Tactical Chem-Light clipped to left flank via twin elastic bands
        const xChem = xLeftMid - rStrapW * 0.5 - L.rChem - 0.008 * S;
        const yChemBot = L.coilCenterY - L.chemH * 0.5;
        const chemGlassGeo = makeLatheProfile([
            [0, yChemBot], [L.rChem, yChemBot], [L.rChem, yChemBot + L.chemH], [0, yChemBot + L.chemH]
        ], 14);
        const chemGlass = markNamedPart(makeMesh('chemlight_outer_tube', chemGlassGeo, matChemGlass, false));
        chemGlass.position.set(xChem, 0, 0.010 * S);
        animGroup.add(chemGlass);
        chemGlassGeo.dispose();

        const chemCoreGeo = makeLatheProfile([
            [0, yChemBot + 0.014 * S], [L.rChem * 0.76, yChemBot + 0.014 * S],
            [L.rChem * 0.76, yChemBot + L.chemH - 0.014 * S], [0, yChemBot + L.chemH - 0.014 * S]
        ], 12);
        const chemCore = markNamedPart(makeMesh('chemlight_inner_core', chemCoreGeo, matChemCore, false));
        chemCore.position.set(xChem, 0, 0.010 * S);
        animGroup.add(chemCore);
        chemCoreGeo.dispose();

        const capBotGeo = makeLatheProfile([
            [0, yChemBot - 0.008 * S], [L.rChem * 1.15, yChemBot - 0.008 * S],
            [L.rChem * 1.15, yChemBot + 0.012 * S], [0, yChemBot + 0.012 * S]
        ], 10);
        const capBot = makeMesh('chemlight_cap_bot', capBotGeo, matPolymer);
        capBot.position.set(xChem, 0, 0.010 * S);
        animGroup.add(capBot);
        capBotGeo.dispose();

        const capTopGeo = makeLatheProfile([
            [0, yChemBot + L.chemH - 0.012 * S], [L.rChem * 1.15, yChemBot + L.chemH - 0.012 * S],
            [L.rChem * 0.92, yChemBot + L.chemH + 0.016 * S], [0, yChemBot + L.chemH + 0.018 * S]
        ], 10);
        const capTop = makeMesh('chemlight_cap_top', capTopGeo, matPolymer);
        capTop.position.set(xChem, 0, 0.010 * S);
        animGroup.add(capTop);
        capTopGeo.dispose();

        for (const [idx, yBandOff] of [-0.032 * S, 0.032 * S].entries()) {
            const bandGeo = makeRoundedBox(L.rChem * 2.4 + 0.022 * S, 0.014 * S, L.rChem * 2.4 + 0.008 * S, 0.004 * S, 1, 2.3);
            const band = makeMesh(`chemlight_keeper_band_${idx + 1}`, bandGeo, matTracer);
            band.position.set(xChem + 0.010 * S, L.coilCenterY + yBandOff, 0.010 * S);
            animGroup.add(band);
            bandGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.coilCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_paracord_coil', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}