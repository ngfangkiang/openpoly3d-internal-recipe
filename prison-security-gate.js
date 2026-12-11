// Asset: prison_security_gate | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2m heavy concrete & barred steel prison security gate with hinged leaf and optional CCTV/beacon/keypad rig.

export const meta = {
    id: 'prison_security_gate',
    name: 'Prison Security Gate',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'security_access'],
    sceneTags: ['prison', 'security', 'gate', 'bars', 'cellblock', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_concrete', options: ['cellblock_concrete', 'max_sec_steel', 'lockdown_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasSecurityRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cellblock Security Gate', values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 3.0, barCount: 7, hasSecurityRig: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell Gate', values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 2.6, barCount: 5, hasSecurityRig: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Sec Open Gate', values: { colorway: 'max_sec_steel', accentColor: '', wallHeight: 3.4, barCount: 9, hasSecurityRig: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Alarm', values: { colorway: 'cellblock_concrete', accentColor: '#FF3B30', wallHeight: 3.0, barCount: 8, hasSecurityRig: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Rusted Yard Gate', values: { colorway: 'lockdown_rust', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 6, hasSecurityRig: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_cell_wall', 'prison_guard_booth', 'prison_watchtower_gate', 'prison_barbed_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_concrete', 'max_sec_steel', 'lockdown_rust'], 'cellblock_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 5, 9, 7);
    const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cellblock_concrete: { concrete: '#8A919A', trim: '#5B636E', steel: '#4B5563', darkIron: '#2F3640', hazard: '#E5A924', beacon: '#FF453A', led: '#34C759' },
        max_sec_steel: { concrete: '#64707D', trim: '#434C57', steel: '#6D7A8A', darkIron: '#28303B', hazard: '#F0B429', beacon: '#00E5FF', led: '#00E5FF' },
        lockdown_rust: { concrete: '#847B73', trim: '#5B5149', steel: '#5B4940', darkIron: '#332C2A', hazard: '#D97724', beacon: '#FF9E2C', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const ledHex = openAmount > 0.05 ? '#34C759' : beaconHex;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.46,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 2.08,
        sidePierW: 0.44,
        lintelH: 0.14,
        sillH: 0.05,
        leafW: 1.03,
        leafH: 2.0,
        gateBotY: 0.056,
        kickH: 0.36,
        rBar: 0.015,
        rHinge: 0.024,
        rDome: 0.058,
        barCount,
        hasSecurityRig
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.35, 2.7, 2.55);
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_prison_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_prison_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_prison_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'panel_lines', weathering: weatherMode
    });
    const matDarkIron = makeMat('mat_prison_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal', weathering: weatherMode
    });
    const matHazard = makeMat('mat_prison_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.10, weathering: weatherMode
    });
    const matGlass = makeMat('mat_prison_glass', 'glass_clear', {
        color: '#202A34', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matBeacon = makeMat('mat_prison_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLed = makeMat('mat_prison_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.35
    });

    const decalSectorMat = makeCanvasDecal('decal_sector_sign', (ctx, w, h) => {
        ctx.fillStyle = '#262C34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(10, 10, w - 20, 26);
        ctx.fillRect(10, h - 36, w - 20, 26);
        ctx.fillStyle = '#1C2127';
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 10); ctx.lineTo(sx + 18, 10); ctx.lineTo(sx + 4, 36); ctx.lineTo(sx - 14, 36);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 36); ctx.lineTo(sx + 18, h - 36); ctx.lineTo(sx + 4, h - 10); ctx.lineTo(sx - 14, h - 10);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#9BA4B0';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR D-04', w * 0.5, h * 0.46, w - 44);
        ctx.fillStyle = '#E5A924';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AUTHORIZED ACCESS ONLY', w * 0.5, h * 0.69, w - 48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.14, transparent: false });

    const decalKeypadMat = makeCanvasDecal('decal_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0F2B38';
        ctx.fillRect(20, 20, w - 40, 74);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, 74);
        ctx.fillStyle = '#7DD3FC';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC LOCK', w * 0.5, 58, w - 56);
        const cols = 3, rows = 4;
        const padX = 28, padY = 114, gap = 12;
        const bw = (w - padX * 2 - gap * (cols - 1)) / cols;
        const bh = (h - padY - 26 - gap * (rows - 1)) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = r === 3 && c === 0 ? '#C93B4B' : r === 3 && c === 2 ? '#34C759' : '#3A4554';
                ctx.fillRect(padX + c * (bw + gap), padY + r * (bh + gap), bw, bh);
            }
        }
    }, {
        width: 256, height: 320, roughness: 0.24, metalness: 0.08, transparent: false,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = Number(applied.openAmount) > 0.05 ? '#34C759' : bHex;
        if (matByName.mat_prison_concrete) matByName.mat_prison_concrete.color.set(p.concrete);
        if (matByName.mat_prison_trim) matByName.mat_prison_trim.color.set(p.trim);
        if (matByName.mat_prison_steel) matByName.mat_prison_steel.color.set(p.steel);
        if (matByName.mat_prison_dark_iron) matByName.mat_prison_dark_iron.color.set(p.darkIron);
        if (matByName.mat_prison_hazard) matByName.mat_prison_hazard.color.set(p.hazard);
        if (matByName.mat_prison_beacon) {
            matByName.mat_prison_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_prison_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_prison_beacon, bHex, 1.65);
        }
        if (matByName.mat_prison_led) {
            matByName.mat_prison_led.color.set(lHex);
            setDayEmissive(matByName.mat_prison_led, lHex, 0.45);
            setNightEmissive(matByName.mat_prison_led, lHex, 1.35);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Concrete Wall & Steel Jamb Frame ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.044, 0.012, 1, smoothVal);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.056, 0.010, 1, 2.65));
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const wallColliderParts = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        wallColliderParts.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const hazardBand = makeMesh(`dado_hazard_${tag}`, makeRoundedBox(L.sidePierW - 0.024, 0.065, L.wallD + 0.054, 0.006, 1, 2.5), matHazard);
        hazardBand.position.set(pierX, L.dadoH - 0.045, 0);
        animGroup.add(hazardBand);

        const jambX = sgn * (L.doorW * 0.5 + 0.055);
        const jamb = markNamedPart(makeMesh(`steel_jamb_${tag}`, jambGeo, matDarkIron));
        jamb.position.set(jambX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(jamb);

        for (const [bi, by] of [[1, 0.28], [2, 1.04], [3, 1.84]]) {
            for (const fz of [-1, 1]) {
                const bolt = makeMesh(`jamb_bolt_${tag}_${bi}_${fz > 0 ? 'f' : 'b'}`, boltGeo, matSteel, false);
                bolt.position.set(jambX, by, fz * (L.wallD * 0.5 + 0.032));
                animGroup.add(bolt);
            }
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    wallColliderParts.push(headerMesh);

    const lintel = markNamedPart(makeMesh('steel_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, L.lintelH, L.wallD + 0.066, 0.012, 1, 2.65)), matDarkIron));
    lintel.position.set(0, L.doorH + L.lintelH * 0.5, 0);
    animGroup.add(lintel);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    wallColliderParts.push(cornice);

    const threshold = markNamedPart(makeMesh('gate_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.sillH, L.wallD + 0.08, 0.008, 1, 2.6)), matDarkIron));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    // Recessed armored steel vestibule alcove behind the barred gate (BLIND_SEALED_DOOR safe)
    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH - L.sillH, 0.26, 0.055, 0.20, 0.008), matTrim));
    vestibule.position.set(0, L.sillH + (L.doorH - L.sillH) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Sector header sign plate + procedural decal
    const signY = Math.min(L.wallH - L.corniceH - 0.14, L.doorH + L.lintelH + Math.max(0.14, (headerH - L.lintelH) * 0.5));
    const signPlate = markNamedPart(makeMesh('sector_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.24, 0.028, 0.006, 1, 2.6)), matDarkIron));
    signPlate.position.set(0, signY, L.wallD * 0.5 + 0.014);
    animGroup.add(signPlate);
    mountSurfaceDecal('sector_sign_decal', signPlate, decalSectorMat, [0.71, 0.205], { face: '+z', surfaceOffset: 0.0045 });

    // ---- 2. Articulated Hinged Barred Steel Security Gate (Zeroed Rest Pose) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.045, 0, L.wallD * 0.5 - 0.045], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const stileW = 0.068;
    const stileD = 0.068;
    const railH = 0.066;
    const railD = 0.056;
    const gateMidY = L.gateBotY + L.leafH * 0.5;
    const gateTopY = L.gateBotY + L.leafH - railH * 0.5;
    const gateBotRailY = L.gateBotY + railH * 0.5;
    const gateMidRailY = L.gateBotY + L.kickH + railH * 0.5;
    const gateLockRailY = L.gateBotY + 1.06;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, stileD, 0.008, 1, 2.65));
    const gateStileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matSteel));
    gateStileL.position.set(stileW * 0.5, gateMidY, 0);
    const gateStileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matSteel));
    gateStileR.position.set(L.leafW - stileW * 0.5, gateMidY, 0);
    doorOff.add(gateStileL, gateStileR);
    stileGeo.dispose();

    const innerSpanW = L.leafW - stileW * 2 + 0.024;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, railH, railD, 0.007, 1, 2.6));
    const gateBotRail = makeMesh('gate_rail_bottom', railGeo, matSteel);
    gateBotRail.position.set(L.leafW * 0.5, gateBotRailY, 0);
    const gateKickRail = makeMesh('gate_rail_kick', railGeo, matSteel);
    gateKickRail.position.set(L.leafW * 0.5, gateMidRailY, 0);
    const gateLockRail = makeMesh('gate_rail_lock', railGeo, matSteel);
    gateLockRail.position.set(L.leafW * 0.5, gateLockRailY, 0);
    const gateTopRail = markNamedPart(makeMesh('gate_rail_top', railGeo, matSteel));
    gateTopRail.position.set(L.leafW * 0.5, gateTopY, 0);
    doorOff.add(gateBotRail, gateKickRail, gateLockRail, gateTopRail);
    railGeo.dispose();

    const kickPlate = markNamedPart(makeMesh('gate_kick_plate', makeRoundedBox(innerSpanW - 0.01, L.kickH - railH * 0.6, 0.036, 0.006, 1, 2.5), matDarkIron));
    kickPlate.position.set(L.leafW * 0.5, L.gateBotY + L.kickH * 0.5 + 0.012, 0);
    doorOff.add(kickPlate);

    const barTopY = gateTopY - railH * 0.35;
    const barBotY = gateMidRailY - railH * 0.25;
    const barLen = barTopY - barBotY;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, lodSeg(10, 6));
    const barStartX = stileW + 0.075;
    const barEndX = L.leafW - stileW - 0.075;
    for (let i = 0; i < L.barCount; i++) {
        const t = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
        const bx = barStartX + t * (barEndX - barStartX);
        const bar = makeMesh(`gate_bar_${i + 1}`, barGeo, matDarkIron);
        bar.position.set(bx, (barTopY + barBotY) * 0.5, 0);
        doorOff.add(bar);
    }
    barGeo.dispose();

    // Heavy Armored Lockbox, Deadbolt, Status LED & Front/Back Pull Handles
    const lockBoxX = L.leafW - stileW - 0.078;
    const lockBox = markNamedPart(makeMesh('gate_lockbox', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.092, 0.010, 1, 2.6)), matDarkIron));
    lockBox.position.set(lockBoxX, gateLockRailY, 0);
    doorOff.add(lockBox);

    const lockLed = makeMesh('gate_lock_led', new THREE.CylinderGeometry(0.014, 0.014, 0.018, 8).rotateX(Math.PI * 0.5), matLed, false);
    lockLed.position.set(lockBoxX, gateLockRailY + 0.068, 0.048);
    doorOff.add(lockLed);

    const handleBarGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.19, 8);
    const handlePostGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.042, 6);
    handlePostGeo.rotateX(Math.PI * 0.5);
    for (const fz of [-1, 1]) {
        const hTag = fz > 0 ? 'f' : 'b';
        const hBar = makeMesh(`gate_handle_${hTag}`, handleBarGeo, matSteel);
        hBar.position.set(lockBoxX - 0.025, gateLockRailY - 0.01, fz * 0.078);
        doorOff.add(hBar);
        for (const [pi, py] of [[1, -0.075], [2, 0.075]]) {
            const post = makeMesh(`gate_handle_post_${hTag}_${pi}`, handlePostGeo, matSteel, false);
            post.position.set(lockBoxX - 0.025, gateLockRailY - 0.01 + py, fz * 0.056);
            doorOff.add(post);
        }
    }
    handleBarGeo.dispose();
    handlePostGeo.dispose();

    // 3 Heavy Knuckle Barrel Hinges
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, lodSeg(10, 6));
    for (const [hi, hy] of [[1, 0.34], [2, 1.06], [3, 1.78]]) {
        const hinge = makeMesh(`gate_hinge_${hi}`, hingeGeo, matDarkIron);
        hinge.position.set(0.0, hy, 0.016);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    // ---- 3. Back-3/4 & Top-Down Industrial Structural Detail ----
    const rearBox = markNamedPart(makeMesh('rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.30, 0.09, 0.010, 1, 2.55)), matSteel));
    rearBox.position.set(-0.77, 1.38, -L.wallD * 0.5 - 0.042);
    animGroup.add(rearBox);

    makeStrutBetween('rear_conduit_upper', [-0.81, 1.50, -L.wallD * 0.5 - 0.036], [-0.81, L.wallH - L.corniceH + 0.02, -L.wallD * 0.5 - 0.036], 0.016, matDarkIron, { embed: 0.02, parent: animGroup });
    makeStrutBetween('rear_conduit_lower', [-0.73, 1.24, -L.wallD * 0.5 - 0.036], [-0.73, L.dadoH - 0.02, -L.wallD * 0.5 - 0.036], 0.016, matDarkIron, { embed: 0.02, parent: animGroup });

    const rearVent = makeMesh('rear_service_vent', makeRecessedPanel(0.26, 0.34, 0.05, 0.03, 0.028, 0.006, { face: '-z' }), matDarkIron);
    rearVent.position.set(0.77, 1.46, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearVent);

    const topPlateGeo = makeRoundedBox(0.28, 0.026, 0.24, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const topPlate = makeMesh(`cornice_anchor_plate_${sgn > 0 ? 'l' : 'r'}`, topPlateGeo, matSteel);
        topPlate.position.set(sgn * 0.76, L.wallH + 0.011, 0);
        animGroup.add(topPlate);
    }
    topPlateGeo.dispose();

    // ---- 4. Optional Security Rig (Alarm Beacon, CCTV Dome, Keycard Terminal, Anti-Climb Rail) ----
    if (L.hasSecurityRig) {
        // Overhead Caged Alarm Strobe Beacon
        const beaconY = L.wallH - L.corniceH * 0.5;
        const beaconZ = L.wallD * 0.5 + 0.088;
        const beaconMount = markNamedPart(makeMesh('alarm_beacon_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.11, 0.010, 1, 2.6)), matDarkIron));
        beaconMount.position.set(0, beaconY, beaconZ - 0.035);
        animGroup.add(beaconMount);

        const beaconBase = makeMesh('alarm_beacon_base', new THREE.CylinderGeometry(0.052, 0.058, 0.036, lodSeg(12, 8)), matSteel);
        beaconBase.position.set(0, beaconY + 0.068, beaconZ);
        animGroup.add(beaconBase);

        const beaconCore = markNamedPart(makeMesh('alarm_beacon_core', makeFaceted(new THREE.CylinderGeometry(0.036, 0.044, 0.082, 8)), matBeacon, false));
        beaconCore.position.set(0, beaconY + 0.122, beaconZ);
        animGroup.add(beaconCore);

        const beaconCap = makeMesh('alarm_beacon_cap', new THREE.CylinderGeometry(0.044, 0.044, 0.016, 10), matDarkIron);
        beaconCap.position.set(0, beaconY + 0.166, beaconZ);
        animGroup.add(beaconCap);

        // Upper-Left Pier Armored CCTV Dome Camera
        const camX = -0.78;
        const camY = Math.min(L.wallH - L.corniceH - 0.24, 2.24);
        const camBase = makeMesh('cctv_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.032, 0.008, 1, 2.6)), matDarkIron);
        camBase.position.set(camX, camY, L.wallD * 0.5 + 0.014);
        animGroup.add(camBase);

        makeStrutBetween('cctv_arm', [camX, camY, L.wallD * 0.5 + 0.01], [camX, camY - 0.04, L.wallD * 0.5 + 0.15], 0.018, matSteel, { embed: 0.016, parent: animGroup });

        const camHousing = markNamedPart(makeMesh('cctv_dome_housing', new THREE.CylinderGeometry(L.rDome + 0.012, L.rDome + 0.008, 0.046, lodSeg(14, 8)), matSteel));
        camHousing.position.set(camX, camY - 0.04, L.wallD * 0.5 + 0.15);
        animGroup.add(camHousing);

        const camLens = makeMesh('cctv_lens_dome', new THREE.SphereGeometry(L.rDome, lodSeg(14, 8), 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), matGlass, false);
        camLens.position.set(camX, camY - 0.058, L.wallD * 0.5 + 0.15);
        animGroup.add(camLens);

        // Right Pier Electronic Keycard & Keypad Access Terminal
        const termX = 0.78;
        const termY = 1.24;
        const termBox = markNamedPart(makeMesh('keypad_terminal_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.072, 0.010, 1, 2.6)), matDarkIron));
        termBox.position.set(termX, termY, L.wallD * 0.5 + 0.034);
        animGroup.add(termBox);

        mountSurfaceDecal('keypad_ui_decal', termBox, decalKeypadMat, [0.148, 0.195], { face: '+z', surfaceOffset: 0.0045 });

        const termLed = makeMesh('keypad_status_led', makeRoundedBox(0.09, 0.016, 0.014, 0.004, 1, 2.4), matLed, false);
        termLed.position.set(termX, termY + 0.124, L.wallD * 0.5 + 0.048);
        animGroup.add(termLed);

        makeStrutBetween('keypad_conduit', [termX, termY + 0.11, L.wallD * 0.5 + 0.02], [termX, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.02], 0.014, matSteel, { embed: 0.018, parent: animGroup });

        // Top Cornice Anti-Climb Twin Security Rail (strictly inset inside x in [-0.94, +0.94])
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`top_rail_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.76, L.wallH, 0], [sgn * 0.76, L.wallH + 0.24, 0.05], 0.016, matDarkIron, { embed: 0.02, parent: animGroup });
        }
        makeStrutBetween('top_rail_bar_low', [-0.92, L.wallH + 0.12, 0.025], [0.92, L.wallH + 0.12, 0.025], 0.012, matSteel, { embed: 0.01, parent: animGroup });
        makeStrutBetween('top_rail_bar_high', [-0.92, L.wallH + 0.22, 0.048], [0.92, L.wallH + 0.22, 0.048], 0.012, matSteel, { embed: 0.01, parent: animGroup });
    }
    boltGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.78, 1.56, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallColliderParts, { name: 'col_wall_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([gateStileL, gateStileR, gateTopRail, gateBotRail], { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}