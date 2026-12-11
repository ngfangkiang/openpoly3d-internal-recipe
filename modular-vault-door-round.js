// Asset: modular_vault_door_round | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_vault_door_round',
    name: 'Modular Round Vault Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_vault_door', 'rotary_wheel_lock', 'tiling_wall'],
    sceneTags: ['vault', 'door', 'round', 'bunker', 'modular', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_vault', options: ['gunmetal_vault', 'brass_bank', 'bunker_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSecurityConsole: { type: 'boolean', group: 'structure', default: true },
        hasHazardTrim: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sealed Gunmetal Vault', values: { colorway: 'gunmetal_vault', accentColor: '', wallHeight: 3.0, hasSecurityConsole: true, hasHazardTrim: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bare Bulkhead', values: { colorway: 'gunmetal_vault', accentColor: '', wallHeight: 2.6, hasSecurityConsole: false, hasHazardTrim: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Open Brass Bank', values: { colorway: 'brass_bank', accentColor: '', wallHeight: 3.4, hasSecurityConsole: true, hasHazardTrim: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Lockdown Active', values: { colorway: 'gunmetal_vault', accentColor: '#00E5FF', wallHeight: 3.0, hasSecurityConsole: true, hasHazardTrim: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Bunker Olive Breach', values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', wallHeight: 3.2, hasSecurityConsole: false, hasHazardTrim: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_corridor_wall', 'modular_security_airlock_door', 'industrial_vault_gold_cart', 'wall_biometric_scanner_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_vault', 'brass_bank', 'bunker_olive'], 'gunmetal_vault');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSecurityConsole = options.hasSecurityConsole !== undefined ? Boolean(options.hasSecurityConsole) : true;
    const hasHazardTrim = options.hasHazardTrim !== undefined ? Boolean(options.hasHazardTrim) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSecurityConsole, hasHazardTrim, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gunmetal_vault: { concrete: '#6A717B', frame: '#47505C', steel: '#A8B5C4', brass: '#D4A24C', dark: '#2E343D', glow: '#00E5FF', hazard: '#E8A828' },
        brass_bank: { concrete: '#7D7870', frame: '#3B424D', steel: '#C2CBD4', brass: '#DFAD52', dark: '#292D33', glow: '#FF9E2C', hazard: '#D99B26' },
        bunker_olive: { concrete: '#6B6E63', frame: '#4E5847', steel: '#99A39E', brass: '#C49A48', dark: '#2D322B', glow: '#FF9E2C', hazard: '#E09F24' }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_vault;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.40,
        corniceH: 0.22,
        dadoH: 0.36,
        pierW: 0.22,
        spandrelW: 1.56,
        spandrelD: 0.36,
        doorCenterY: 1.08,
        rOpening: 0.70,
        rFlangeOuter: 0.82,
        rFlangeInner: 0.68,
        rDoorOuter: 0.73,
        rDoorPlug: 0.665,
        doorThick: 0.16,
        hingeX: 0.85,
        hingeZ: 0.34,
        rWheel: 0.30,
        rWheelHub: 0.095,
        rBolt: 0.028,
        boltCount: 8,
        rivetCount: 12,
        hasSecurityConsole: hasSecurityConsole ? 1 : 0,
        hasHazardTrim: hasHazardTrim ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_vault_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.40, hdrMetalness: 0.72, aoYRange: [0, L.wallH], microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_vault_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_vault_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.64, metalness: 0.22, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: '#9ADAF5', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_vault_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('decal_vault_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#20262E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DFAD52';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 40; i++) {
            const a = (i / 40) * Math.PI * 2 - Math.PI * 0.5;
            const len = i % 5 === 0 ? 22 : 11;
            ctx.strokeStyle = i % 5 === 0 ? '#F4E4BC' : '#8A95A5';
            ctx.lineWidth = i % 5 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
            ctx.lineTo(cx + Math.cos(a) * (r - 12 - len), cy + Math.sin(a) * (r - 12 - len));
            ctx.stroke();
        }
        ctx.fillStyle = '#DFAD52';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-04', cx, cy, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    const matSignDecal = makeCanvasDecal('decal_vault_sign', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT 04', w * 0.5, h * 0.42, w * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SEC-CLASS A', w * 0.5, h * 0.75, w * 0.80);
    }, { width: 512, height: 192, transparent: false, roughness: 0.38, metalness: 0.20 });

    const matHazardDecal = makeCanvasDecal('decal_vault_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A828';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        const stripe = 36;
        for (let x = -h; x < w + h; x += stripe * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripe, h);
            ctx.lineTo(x + stripe + h * 0.85, 0);
            ctx.lineTo(x + h * 0.85, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 128, transparent: false, roughness: 0.52, metalness: 0.08 });

    const matConsoleDecal = makeCanvasDecal('decal_vault_console', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(openAmount > 0.05 ? 'UNLOCKED' : 'SEALED', w * 0.5, h * 0.28, w * 0.82);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = '#1E3A4C';
                ctx.fillRect(42 + c * 62, 108 + r * 42, 48, 30);
                ctx.strokeStyle = glowHex;
                ctx.lineWidth = 2;
                ctx.strokeRect(42 + c * 62, 108 + r * 42, 48, 30);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_vault;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_frame) matByName.mat_vault_frame.color.set(p.frame);
        if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_dark) matByName.mat_vault_dark.color.set(p.dark);
        if (matByName.mat_vault_emissive) {
            matByName.mat_vault_emissive.color.set(g);
            setDayEmissive(matByName.mat_vault_emissive, g, 0.35);
            setNightEmissive(matByName.mat_vault_emissive, g, 1.65);
        }
        if (matByName.decal_vault_console) {
            setDayEmissive(matByName.decal_vault_console, g, 0.25);
            setNightEmissive(matByName.decal_vault_console, g, 1.15);
        }
    });

    const spandrelH = L.wallH - L.corniceH;

    // 1. Flat-mating left & right structural bulkhead piers (flush at x = ±1.000m)
    const pierGeo = makeRoundedBox(L.pierW, spandrelH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.036, 0.010, 1, smooth);
    const rearStiffenerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, spandrelH - 0.16, 0.052, 0.008, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`vault_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, spandrelH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`vault_dado_${tag}`, dadoGeo, matFrame);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const stiff = makeMesh(`vault_rear_stiffener_${tag}`, rearStiffenerGeo, matFrame);
        stiff.position.set(pierX - sgn * 0.02, spandrelH * 0.5, -L.wallD * 0.5 - 0.018);
        animGroup.add(stiff);

        if (hasHazardTrim) {
            mountSurfaceDecal(`decal_hazard_${tag}`, dado, matHazardDecal, [0.16, 0.08], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02]
            });
            const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.06, 0.010, 1, smooth));
            const topGusset = makeMesh(`vault_gusset_top_${tag}`, gussetGeo, matDark);
            topGusset.position.set(pierX - sgn * 0.01, spandrelH - 0.12, L.wallD * 0.5 + 0.015);
            animGroup.add(topGusset);
            gussetGeo.dispose();
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    rearStiffenerGeo.dispose();

    // 2. Top cornice beam (flush at x = ±1.000m) + top-down maintenance hatch & lifting lugs
    const cornice = markNamedPart(makeMesh('vault_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matFrame));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topHatch = makeMesh('vault_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.036, 0.26, 0.008, 1, smooth)), matSteel);
    topHatch.position.set(0, L.wallH + 0.008, 0);
    animGroup.add(topHatch);

    const lugGeo = new THREE.TorusGeometry(0.042, 0.012, 6, 12);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`vault_lift_lug_${sgn > 0 ? 'r' : 'l'}`, lugGeo, matDark);
        lug.position.set(sgn * 0.62, L.wallH + 0.022, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Central bulkhead spandrel with TRUE circular doorway hole (zero blind sealed door!)
    const segCircle = lodSeg(32, 20);
    const holePts = [];
    for (let i = 0; i < segCircle; i++) {
        const a = -(i / segCircle) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rOpening, L.doorCenterY + Math.sin(a) * L.rOpening]);
    }
    const halfSpW = L.spandrelW * 0.5 + 0.008;
    const spandrelOuter = [[-halfSpW, 0], [halfSpW, 0], [halfSpW, spandrelH], [-halfSpW, spandrelH]];
    const spandrelGeo = makeBeveledExtrude(spandrelOuter, L.spandrelD, 0.0, { axis: 'z', holes: [holePts] });
    const spandrelMesh = markNamedPart(makeMesh('vault_bulkhead_spandrel', spandrelGeo, matConcrete));
    spandrelMesh.userData.aoOccluder = false;
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // Upper vault designation plaque mounted cleanly on the spandrel above the circular flange
    const plaqueY = Math.min(spandrelH - 0.16, L.doorCenterY + L.rFlangeOuter + 0.22);
    const signPlaque = markNamedPart(makeMesh('vault_sign_plaque', makeRoundedBox(0.66, 0.22, 0.032, 0.008, 1, smooth), matDark));
    signPlaque.position.set(0, plaqueY, L.spandrelD * 0.5 + 0.012);
    animGroup.add(signPlaque);
    mountSurfaceDecal('decal_sign_front', signPlaque, matSignDecal, [0.60, 0.18], { face: '+z', surfaceOffset: 0.0045 });

    // 4. Deep Circular Steel Tunnel Liner & Front/Rear Armored Flanges
    const flangeOuterPts = [];
    const flangeInnerPts = [];
    const linerOuterPts = [];
    const linerInnerPts = [];
    for (let i = 0; i < segCircle; i++) {
        const aOut = (i / segCircle) * Math.PI * 2;
        const aIn = -aOut;
        flangeOuterPts.push([Math.cos(aOut) * L.rFlangeOuter, Math.sin(aOut) * L.rFlangeOuter]);
        flangeInnerPts.push([Math.cos(aIn) * L.rFlangeInner, Math.sin(aIn) * L.rFlangeInner]);
        linerOuterPts.push([Math.cos(aOut) * (L.rOpening + 0.016), Math.sin(aOut) * (L.rOpening + 0.016)]);
        linerInnerPts.push([Math.cos(aIn) * (L.rOpening - 0.024), Math.sin(aIn) * (L.rOpening - 0.024)]);
    }

    const linerGeo = makeBeveledExtrude(linerOuterPts, L.wallD + 0.04, 0.006, { axis: 'z', holes: [linerInnerPts] });
    const tunnelLiner = markNamedPart(makeMesh('vault_tunnel_liner', linerGeo, matDark));
    tunnelLiner.position.set(0, L.doorCenterY, 0);
    tunnelLiner.userData.aoOccluder = false;
    animGroup.add(tunnelLiner);
    linerGeo.dispose();

    // Recessed interior vestibule strip light at crown of tunnel
    const tunnelLight = makeMesh('vault_tunnel_light', makeRoundedBox(0.32, 0.028, 0.16, 0.006, 1, 2.4), matGlow, false);
    tunnelLight.position.set(0, L.doorCenterY + L.rOpening - 0.032, 0);
    animGroup.add(tunnelLight);

    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangeOuterPts, 0.072, 0.012, { axis: 'z', holes: [flangeInnerPts] }));
    const frontFlange = markNamedPart(makeMesh('vault_flange_front', flangeGeo, matFrame));
    frontFlange.position.set(0, L.doorCenterY, L.spandrelD * 0.5 + 0.024);
    animGroup.add(frontFlange);

    const rearFlange = markNamedPart(makeMesh('vault_flange_rear', flangeGeo, matFrame));
    rearFlange.position.set(0, L.doorCenterY, -L.spandrelD * 0.5 - 0.024);
    animGroup.add(rearFlange);
    flangeGeo.dispose();

    // Chunky hex rivets around both front and rear flanges
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.026, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rRivetRing = (L.rFlangeOuter + L.rFlangeInner) * 0.5;
    for (let i = 0; i < L.rivetCount; i++) {
        const a = (i / L.rivetCount) * Math.PI * 2 + Math.PI / L.rivetCount;
        const rx = Math.cos(a) * rRivetRing;
        const ry = L.doorCenterY + Math.sin(a) * rRivetRing;
        const rf = makeMesh(`vault_rivet_f_${i + 1}`, rivetGeo, matSteel);
        rf.position.set(rx, ry, L.spandrelD * 0.5 + 0.068);
        animGroup.add(rf);
        const rb = makeMesh(`vault_rivet_b_${i + 1}`, rivetGeo, matSteel);
        rb.position.set(rx, ry, -L.spandrelD * 0.5 - 0.068);
        animGroup.add(rb);
    }
    rivetGeo.dispose();

    // 8 locking bolt receiver sockets recessed along tunnel rim
    const socketGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.024, 10);
    for (let i = 0; i < L.boltCount; i++) {
        const a = (i / L.boltCount) * Math.PI * 2 + Math.PI / 8;
        const sock = makeMesh(`vault_bolt_socket_${i + 1}`, socketGeo, matBrass);
        sock.position.set(Math.cos(a) * (L.rOpening - 0.018), L.doorCenterY + Math.sin(a) * (L.rOpening - 0.018), 0.11);
        sock.rotation.z = a + Math.PI * 0.5;
        animGroup.add(sock);
    }
    socketGeo.dispose();

    // Heavy steel threshold step plate bridging floor to circular lip
    const threshStep = markNamedPart(makeMesh('vault_threshold_step', bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.22, L.wallD + 0.12, 0.014, 1, smooth)), matDark));
    threshStep.position.set(0, 0.11, 0);
    animGroup.add(threshStep);

    const threshPlate = makeMesh('vault_threshold_tread', makeRoundedBox(1.12, 0.036, L.wallD + 0.15, 0.008, 1, smooth), matSteel);
    threshPlate.position.set(0, 0.225, 0);
    animGroup.add(threshPlate);

    // 5. Heavy Armored Hinge Column (Left side, x = -L.hingeX, z = L.hingeZ)
    const knuckleGeo = makeLatheProfile([
        [0, -0.07], [0.068, -0.07], [0.076, -0.055], [0.076, 0.055], [0.068, 0.07], [0, 0.07]
    ], lodSeg(16, 10));
    for (const [idx, dy] of [[1, 0.42], [2, -0.42]]) {
        const knuckle = markNamedPart(makeMesh(`vault_hinge_knuckle_${idx}`, knuckleGeo, matFrame));
        knuckle.position.set(-L.hingeX, L.doorCenterY + dy, L.hingeZ);
        animGroup.add(knuckle);

        const gusset = makeStrutBetween(`vault_hinge_mount_${idx}`, [-L.hingeX, L.doorCenterY + dy, L.hingeZ], [-L.hingeX, L.doorCenterY + dy, L.wallD * 0.5 - 0.04], 0.048, matFrame, { embed: 0.02, parent: animGroup });
        gusset.castShadow = true;
    }
    knuckleGeo.dispose();

    const pinShaft = makeMesh('vault_hinge_pin', makeLatheProfile([
        [0, -0.54], [0.042, -0.54], [0.048, -0.50], [0.038, -0.48], [0.038, 0.48], [0.048, 0.50], [0.042, 0.54], [0, 0.54]
    ], lodSeg(14, 10)), matBrass);
    pinShaft.position.set(-L.hingeX, L.doorCenterY, L.hingeZ);
    animGroup.add(pinShaft);

    // 6. Articulated Circular Vault Door Pivot (`door_l_pivot` -> `door_open_offset`)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hingeX, L.doorCenterY, L.hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const doorLocalX = L.hingeX;
    const doorLocalZ = L.spandrelD * 0.5 + 0.04 - L.hingeZ;

    // Watertight stepped circular steel door slab (Lathe rotated +90 deg around X so +Y -> +Z)
    const doorGeo = makeLatheProfile([
        [0, -0.15],
        [L.rDoorPlug - 0.02, -0.15],
        [L.rDoorPlug, -0.13],
        [L.rDoorPlug, -0.02],
        [L.rDoorOuter - 0.02, 0.0],
        [L.rDoorOuter, 0.02],
        [L.rDoorOuter, 0.075],
        [L.rDoorOuter - 0.035, 0.105],
        [0.48, 0.112],
        [0.45, 0.125],
        [0, 0.125]
    ], segCircle);
    doorGeo.rotateX(Math.PI * 0.5);
    const doorLeaf = markNamedPart(makeMesh('vault_door_leaf', doorGeo, matSteel));
    doorLeaf.position.set(doorLocalX, 0, doorLocalZ);
    doorOff.add(doorLeaf);
    doorGeo.dispose();

    // Brass decorative trim ring around front face of door
    const trimRing = makeMesh('vault_door_brass_ring', new THREE.TorusGeometry(0.56, 0.022, 8, segCircle), matBrass);
    trimRing.position.set(doorLocalX, 0, doorLocalZ + 0.115);
    doorOff.add(trimRing);

    // Sculpted crane arms connecting hinge pin to door hub
    for (const [idx, dy] of [[1, 0.34], [2, -0.34]]) {
        makeStrutBetween(`vault_crane_arm_${idx}`, [0, dy, 0], [doorLocalX - 0.18, dy * 0.42, doorLocalZ + 0.135], [0.038, 0.032], matFrame, { embed: 0.025, parent: doorOff });
        const collar = makeMesh(`vault_crane_collar_${idx}`, makeRoundedBox(0.11, 0.10, 0.09, 0.012, 1, smooth), matBrass);
        collar.position.set(0, dy, 0);
        doorOff.add(collar);
    }
    const craneHub = makeMesh('vault_crane_hub', makeRoundedBox(0.32, 0.44, 0.07, 0.016, 1, smooth), matFrame);
    craneHub.position.set(doorLocalX - 0.10, 0, doorLocalZ + 0.135);
    doorOff.add(craneHub);

    // 8 Radial steel locking bolts (retract smoothly when openAmount > 0)
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.12], [L.rBolt * 0.78, 0.14], [0, 0.14]
    ], lodSeg(12, 8));
    const boltRetract = openAmount * 0.058;
    for (let i = 0; i < L.boltCount; i++) {
        const a = (i / L.boltCount) * Math.PI * 2 + Math.PI / 8;
        const rBase = L.rDoorPlug - 0.075 - boltRetract;
        const bolt = makeMesh(`vault_lock_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(doorLocalX + Math.cos(a) * rBase, Math.sin(a) * rBase, doorLocalZ - 0.045);
        bolt.rotation.z = a - Math.PI * 0.5;
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Rear gearbox inspection window + internal brass cog gear (visible in back_34 & open state)
    const rearBezel = makeMesh('vault_rear_bezel', new THREE.TorusGeometry(0.28, 0.026, 8, 24), matFrame);
    rearBezel.position.set(doorLocalX, 0, doorLocalZ - 0.155);
    doorOff.add(rearBezel);

    const cogGeo = makeBeveledExtrude(makeCogPoints(12, 0.21, 0.15, 0.48), 0.028, 0.005, { axis: 'z' });
    const rearCog = makeMesh('vault_rear_gear', cogGeo, matBrass);
    rearCog.position.set(doorLocalX, 0, doorLocalZ - 0.148);
    rearCog.rotation.z = openAmount * 1.2;
    doorOff.add(rearCog);
    cogGeo.dispose();

    const rearGlass = makeMesh('vault_rear_glass', new THREE.CylinderGeometry(0.26, 0.26, 0.012, 20), matGlass, false);
    rearGlass.rotation.x = Math.PI * 0.5;
    rearGlass.position.set(doorLocalX, 0, doorLocalZ - 0.172);
    doorOff.add(rearGlass);

    // 7. Rotary Locking Wheel (`wheel_pivot` -> `wheel_spin_offset`)
    const wheelZ = doorLocalZ + 0.22;
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOff, [doorLocalX, 0, wheelZ], {
        role: 'vault_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_spin_offset', { rot: [0, 0, openAmount * Math.PI * 1.5] });

    const wheelStem = makeMesh('vault_wheel_stem', makeLatheProfile([
        [0, -0.09], [0.052, -0.09], [0.052, 0.03], [L.rWheelHub, 0.04], [L.rWheelHub, 0.075], [L.rWheelHub - 0.012, 0.088], [0, 0.088]
    ], lodSeg(18, 12)), matBrass);
    wheelStem.rotation.x = Math.PI * 0.5;
    wheelOff.add(wheelStem);

    mountSurfaceDecal('decal_wheel_dial', wheelStem, matDialDecal, [L.rWheelHub * 1.68, L.rWheelHub * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', new THREE.TorusGeometry(L.rWheel, 0.030, 10, lodSeg(28, 18)), matSteel));
    wheelOff.add(wheelRim);

    const spokeGeo = new THREE.CylinderGeometry(0.018, 0.022, L.rWheel - 0.04, 8);
    const gripGeo = makeLatheProfile([
        [0, 0], [0.020, 0], [0.024, 0.03], [0.024, 0.075], [0.016, 0.092], [0, 0.092]
    ], 10);
    gripGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const spoke = makeMesh(`vault_wheel_spoke_${i + 1}`, spokeGeo, matBrass);
        spoke.position.set(Math.cos(a) * (L.rWheel * 0.5), Math.sin(a) * (L.rWheel * 0.5), 0);
        spoke.rotation.z = a - Math.PI * 0.5;
        wheelOff.add(spoke);

        const grip = makeMesh(`vault_wheel_grip_${i + 1}`, gripGeo, matDark);
        grip.position.set(Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, 0.015);
        wheelOff.add(grip);
    }
    spokeGeo.dispose();
    gripGeo.dispose();

    // 8. Optional Security Console, Armored Conduit & Overhead Beacon (`hasSecurityConsole`)
    if (hasSecurityConsole) {
        const consoleBox = markNamedPart(makeMesh('vault_security_console', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.085, 0.012, 1, smooth)), matFrame));
        consoleBox.position.set(0.86, 1.32, L.wallD * 0.5 + 0.032);
        animGroup.add(consoleBox);

        mountSurfaceDecal('decal_console_screen', consoleBox, matConsoleDecal, [0.135, 0.18], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.015]
        });

        const conduitGeo = makeTaperedTube([
            [0.86, 1.44, L.wallD * 0.5 + 0.022],
            [0.86, spandrelH - 0.14, L.wallD * 0.5 + 0.022],
            [0.72, spandrelH - 0.14, L.wallD * 0.5 + 0.022],
            [0.44, plaqueY, L.spandrelD * 0.5 + 0.026]
        ], 0.016, 16, 8);
        const conduit = makeMesh('vault_conduit_pipe', conduitGeo, matSteel);
        animGroup.add(conduit);
        conduitGeo.dispose();

        const beaconBase = makeMesh('vault_beacon_base', makeRoundedBox(0.12, 0.09, 0.11, 0.010, 1, smooth), matDark);
        beaconBase.position.set(0.44, plaqueY, L.spandrelD * 0.5 + 0.045);
        animGroup.add(beaconBase);

        const beaconLens = makeMesh('vault_beacon_lens', new THREE.SphereGeometry(0.044, 12, 10), matGlow, false);
        beaconLens.position.set(0.44, plaqueY, L.spandrelD * 0.5 + 0.098);
        animGroup.add(beaconLens);
    }

    // Rear emergency manual release box (adds authentic back-3/4 utility)
    const rearBox = makeMesh('vault_rear_release_box', makeRoundedBox(0.14, 0.20, 0.06, 0.008, 1, smooth), matDark);
    rearBox.position.set(0.84, 1.24, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearBox);

    const rearLever = makeMesh('vault_rear_release_lever', makeRoundedBox(0.028, 0.11, 0.028, 0.005, 1, 2.4), matBrass);
    rearLever.position.set(0.84, 1.26, -L.wallD * 0.5 - 0.056);
    rearLever.rotation.x = 0.25;
    animGroup.add(rearLever);

    // 9. Standard Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, plaqueY, L.spandrelD * 0.5 + 0.032], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [-0.84, L.wallH * 0.5, 0], halfExtents: [0.16, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [0.84, L.wallH * 0.5, 0], halfExtents: [0.16, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addAutoCollider(doorOff, { name: 'col_vault_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}