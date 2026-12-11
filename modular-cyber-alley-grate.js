// Asset: modular_cyber_alley_grate | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: top-center (2.000m grid-locked)
// Features: Recessed coolant sump, dynamic grate bars, hinged service hatch, asymmetric cyber conduit.

export const meta = {
    id: 'modular_cyber_alley_grate',
    name: 'Modular Cyber Alley Grate',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_floor', 'drainage_grate'],
    sceneTags: ['cyberpunk', 'alley', 'grate', 'modular', 'drain', 'industrial', 'sci_fi', 'floor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_rain', options: ['neon_rain', 'hazard_amber', 'crimson_sector'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trenchDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        grateBarCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasSideConduit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neon Rain Alley Grate',
            values: { colorway: 'neon_rain', accentColor: '', trenchDepth: 0.42, grateBarCount: 7, hasSideConduit: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Grate',
            values: { colorway: 'neon_rain', accentColor: '', trenchDepth: 0.30, grateBarCount: 5, hasSideConduit: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Deep Open Service Hatch',
            values: { colorway: 'hazard_amber', accentColor: '', trenchDepth: 0.56, grateBarCount: 9, hasSideConduit: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Night Coolant Glow',
            values: { colorway: 'neon_rain', accentColor: '#00E5FF', trenchDepth: 0.46, grateBarCount: 7, hasSideConduit: true, openAmount: 0.35, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Sector Vent',
            values: { colorway: 'crimson_sector', accentColor: '#FF3B6B', trenchDepth: 0.38, grateBarCount: 9, hasSideConduit: false, openAmount: 0.55, nightMode: false }
        }
    },
    relatedAssets: ['modular_cyber_alley_wall', 'modular_cyber_neon_arch', 'cyber_street_junction_box', 'cyber_holo_barrier_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerMaterialEffect, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_rain', 'hazard_amber', 'crimson_sector'], 'neon_rain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trenchDepth = clamp(options.trenchDepth, 0.30, 0.56, 0.42);
    const grateBarCount = clampInt(options.grateBarCount, 5, 9, 7);
    const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trenchDepth, grateBarCount, hasSideConduit, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_rain: {
            asphalt: '#2E333B', trench: '#1F242B', frame: '#444C57', steel: '#6C7684',
            hazard: '#D4A24C', brass: '#C69244', coolant: '#148EA8', emissive: '#00E5FF'
        },
        hazard_amber: {
            asphalt: '#34383F', trench: '#23262B', frame: '#4B5059', steel: '#7A828E',
            hazard: '#E09F2E', brass: '#C98A3A', coolant: '#2E7E72', emissive: '#FF9E2C'
        },
        crimson_sector: {
            asphalt: '#2B2D36', trench: '#1B1D24', frame: '#3E424E', steel: '#6E7482',
            hazard: '#C93B4B', brass: '#B88948', coolant: '#7E2E58', emissive: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_rain;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: 0.10,
        pitW: 1.24,
        pitD: 1.16,
        trenchDepth,
        curbW: 0.09,
        curbH: 0.036,
        lidW: 1.20,
        lidD: 1.14,
        lidH: 0.040,
        hingeZ: -0.575,
        barCount: grateBarCount,
        rPipe: 0.050,
        rConduit: 0.028
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matAsphalt = makeMat('mat_alley_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrench = makeMat('mat_alley_trench', 'stone_mineral', {
        color: pal.trench, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matFrame = makeMat('mat_curb_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.24,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_grate_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_hazard_trim', 'primary_surface', {
        color: pal.hazard, roughness: 0.44, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 109,
        colorRamp: [pal.trench, pal.coolant, glowHex, '#E8FFFF']
    });
    const matCoolant = makeMat('mat_coolant_water', 'glass_clear', {
        color: pal.coolant, map: causticTex, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.84, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    registerMaterialEffect(matCoolant, { scrollUV: [0.0, 0.12] });

    const matEmissive = makeMat('mat_cyber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_alley_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 22;
        for (let x = -h; x < w * 0.24; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + 34, 16);
            ctx.lineTo(x + 34, 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(235, 244, 255, 0.86)';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.27, 20, w * 0.69, h - 40);
        ctx.fillStyle = 'rgba(235, 244, 255, 0.92)';
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // DRAIN-09', w * 0.30, h * 0.42, w * 0.63);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HIGH PRESSURE COOLANT', w * 0.30, h * 0.72, w * 0.63);
    }, { width: 512, height: 144, roughness: 0.78, metalness: 0.04, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_rain;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_alley_asphalt) matByName.mat_alley_asphalt.color.set(p.asphalt);
        if (matByName.mat_alley_trench) matByName.mat_alley_trench.color.set(p.trench);
        if (matByName.mat_curb_frame) matByName.mat_curb_frame.color.set(p.frame);
        if (matByName.mat_grate_steel) matByName.mat_grate_steel.color.set(p.steel);
        if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
        if (matByName.mat_coolant_water) {
            matByName.mat_coolant_water.color.set(p.coolant);
            setDayEmissive(matByName.mat_coolant_water, g, 0.14);
            setNightEmissive(matByName.mat_coolant_water, g, 0.55);
        }
        if (matByName.mat_cyber_glow) {
            matByName.mat_cyber_glow.color.set(g);
            setDayEmissive(matByName.mat_cyber_glow, g, 0.45);
            setNightEmissive(matByName.mat_cyber_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m x 2.000m Walkable Alley Deck (flat mating edges at x/z = +/-1.000, top at y = 0.000)
    const sideDeckW = (L.tileW - L.pitW) * 0.5;
    const endDeckD = (L.tileD - L.pitD) * 0.5;
    const sideDeckGeo = makeRoundedBox(sideDeckW, L.slabH, L.tileD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] });
    const deckLeft = markNamedPart(makeMesh('deck_side_l', sideDeckGeo, matAsphalt));
    deckLeft.position.set(L.tileW * 0.5 - sideDeckW * 0.5, -L.slabH * 0.5, 0);
    const deckRight = markNamedPart(makeMesh('deck_side_r', sideDeckGeo, matAsphalt));
    deckRight.position.set(-(L.tileW * 0.5 - sideDeckW * 0.5), -L.slabH * 0.5, 0);
    animGroup.add(deckLeft, deckRight);
    sideDeckGeo.dispose();

    const endDeckGeo = makeRoundedBox(L.pitW, L.slabH, endDeckD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] });
    const deckFront = markNamedPart(makeMesh('deck_front', endDeckGeo, matAsphalt));
    deckFront.position.set(0, -L.slabH * 0.5, L.tileD * 0.5 - endDeckD * 0.5);
    const deckRear = markNamedPart(makeMesh('deck_rear', endDeckGeo, matAsphalt));
    deckRear.position.set(0, -L.slabH * 0.5, -(L.tileD * 0.5 - endDeckD * 0.5));
    animGroup.add(deckFront, deckRear);
    endDeckGeo.dispose();

    mountSurfaceDecal('decal_alley_stencil', deckFront, matStencil, [0.96, 0.17], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.095], conformToSurface: 'auto'
    });

    // 2. Recessed Concrete Drainage Sump, Sub-Floor Coolant Pipes & Scrolling Runoff
    const sumpWallH = L.trenchDepth - L.slabH + 0.02;
    const sumpCenterY = -(L.trenchDepth + L.slabH) * 0.5 + 0.005;
    const trenchFloor = markNamedPart(makeMesh('trench_floor', makeRoundedBox(L.pitW + 0.16, 0.06, L.pitD + 0.16, 0.008, 1, smooth), matTrench));
    trenchFloor.position.set(0, -L.trenchDepth - 0.03, 0);
    animGroup.add(trenchFloor);

    const sideWallGeo = makeRoundedBox(0.08, sumpWallH, L.pitD + 0.16, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const w = makeMesh(`trench_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matTrench);
        w.position.set(sgn * (L.pitW * 0.5 + 0.04), sumpCenterY, 0);
        animGroup.add(w);
    }
    sideWallGeo.dispose();

    const endWallGeo = makeRoundedBox(L.pitW, sumpWallH, 0.08, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const w = makeMesh(`trench_wall_${sgn > 0 ? 'f' : 'b'}`, endWallGeo, matTrench);
        w.position.set(0, sumpCenterY, sgn * (L.pitD * 0.5 + 0.04));
        animGroup.add(w);
    }
    endWallGeo.dispose();

    const coolantSurface = markNamedPart(makeMesh('trench_coolant_surface', makeRoundedBox(L.pitW - 0.02, 0.014, L.pitD - 0.02, 0.004, 1, 2.2), matCoolant, false));
    coolantSurface.position.set(0, -L.trenchDepth + 0.045, 0);
    animGroup.add(coolantSurface);

    const pipeY = -L.trenchDepth + 0.135;
    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.pitW + 0.08, 14);
    pipeGeo.rotateZ(Math.PI * 0.5);
    const flangeGeo = new THREE.CylinderGeometry(L.rPipe * 1.38, L.rPipe * 1.38, 0.042, 12);
    flangeGeo.rotateZ(Math.PI * 0.5);
    for (const [pi, pz] of [[1, -0.27], [2, 0.27]]) {
        const pipe = markNamedPart(makeMesh(`coolant_pipe_${pi}`, pipeGeo, matSteel));
        pipe.position.set(0, pipeY, pz);
        animGroup.add(pipe);
        for (const [fi, fx] of [[1, -0.44], [2, 0.44]]) {
            const flange = makeMesh(`pipe_flange_${pi}_${fi}`, flangeGeo, matBrass);
            flange.position.set(fx, pipeY, pz);
            animGroup.add(flange);
        }
    }
    pipeGeo.dispose();
    flangeGeo.dispose();

    const opticStrip = markNamedPart(makeMesh('trench_optic_strip', makeRoundedBox(L.pitW - 0.12, 0.022, 0.022, 0.006, 1, 2.4), matEmissive, false));
    opticStrip.position.set(0, -L.slabH - 0.055, -(L.pitD * 0.5 - 0.018));
    animGroup.add(opticStrip);

    // 3. Bolted Steel Curb Frame, Corner Bolts & Hazard Trim (strictly inside |x|,|z| <= 0.996)
    const curbSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.pitD + L.curbW * 2, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`curb_rail_${sgn > 0 ? 'l' : 'r'}`, curbSideGeo, matFrame));
        rail.position.set(sgn * (L.pitW * 0.5 + L.curbW * 0.5), -0.004, 0);
        animGroup.add(rail);
    }
    curbSideGeo.dispose();

    const curbEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW, L.curbH, L.curbW, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`curb_rail_${sgn > 0 ? 'f' : 'b'}`, curbEndGeo, matFrame));
        rail.position.set(0, -0.004, sgn * (L.pitD * 0.5 + L.curbW * 0.5));
        animGroup.add(rail);
    }
    curbEndGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.022, 6);
    const boltCoords = [[-0.665, -0.625], [0.665, -0.625], [-0.665, 0.625], [0.665, 0.625]];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`curb_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(boltCoords[i][0], 0.016, boltCoords[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const hazardGeo = makeRoundedBox(1.12, 0.012, 0.048, 0.004, 1, smooth);
    for (const [hi, hz] of [['f', 0.745], ['b', -0.745]]) {
        const strip = makeMesh(`hazard_trim_${hi}`, hazardGeo, matHazard);
        strip.position.set(0, 0.004, hz);
        animGroup.add(strip);
    }
    hazardGeo.dispose();

    // Right-side flush drainage vents for balanced back-3/4 and top-down visual interest
    const sideVentGeo = makeRecessedPanel(0.18, 0.024, 0.34, 0.028, 0.012, 0.006, { upAxis: '+y' });
    for (const [vi, vz] of [[1, -0.44], [2, 0.44]]) {
        const vent = makeMesh(`side_vent_${vi}`, sideVentGeo, matFrame);
        vent.position.set(-0.83, -0.002, vz);
        animGroup.add(vent);
    }
    sideVentGeo.dispose();

    // Rear hinge knuckles bridging rear curb rail and grate lid
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.14, 10);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass));
        knuckle.position.set(sgn * 0.38, 0.012, L.hingeZ);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // 4. Hinged Heavy Cyber Grate Lid (Zeroed Rest Pose + Open Preview via makeOffsetGroup)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, 0.010, L.hingeZ], {
        role: 'hatch_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

    const frameBarT = 0.056;
    const lidSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, L.lidH, L.lidD, 0.009, 1, smooth));
    for (const sgn of [-1, 1]) {
        const sideBar = markNamedPart(makeMesh(`grate_frame_${sgn > 0 ? 'l' : 'r'}`, lidSideGeo, matSteel));
        sideBar.position.set(sgn * (L.lidW * 0.5 - frameBarT * 0.5), -0.010, L.lidD * 0.5);
        lidOff.add(sideBar);
    }
    lidSideGeo.dispose();

    const innerSpanW = L.lidW - frameBarT * 2;
    const lidEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.lidH, frameBarT, 0.009, 1, smooth));
    const lidRearBar = makeMesh('grate_frame_rear', lidEndGeo, matSteel);
    lidRearBar.position.set(0, -0.010, frameBarT * 0.5);
    const lidFrontBar = makeMesh('grate_frame_front', lidEndGeo, matSteel);
    lidFrontBar.position.set(0, -0.010, L.lidD - frameBarT * 0.5);
    lidOff.add(lidRearBar, lidFrontBar);
    lidEndGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.030, 0.036, 0.007, 1, smooth));
    const zStart = 0.13;
    const zEnd = L.lidD - 0.13;
    for (let i = 0; i < L.barCount; i++) {
        const t = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
        const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matSteel);
        bar.position.set(0, -0.011, zStart + (zEnd - zStart) * t);
        lidOff.add(bar);
    }
    barGeo.dispose();

    // Longitudinal under-ribs stepped cleanly in Y below cross-bar tops (zero Z-fighting)
    const ribGeo = makeRoundedBox(0.026, 0.020, L.lidD - frameBarT * 2, 0.005, 1, smooth);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`grate_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
        rib.position.set(sgn * 0.25, -0.019, L.lidD * 0.5);
        lidOff.add(rib);
    }
    ribGeo.dispose();

    const latchBar = markNamedPart(makeMesh('grate_latch_handle', makeRoundedBox(0.24, 0.022, 0.030, 0.006, 1, smooth), matHazard));
    latchBar.position.set(0, 0.013, L.lidD - 0.032);
    const lockLed = makeMesh('grate_lock_led', makeRoundedBox(0.068, 0.012, 0.016, 0.004, 1, 2.2), matEmissive, false);
    lockLed.position.set(0.22, 0.011, L.lidD - 0.028);
    lidOff.add(latchBar, lockLed);

    // 5. Asymmetric Cyber Side Conduit & Junction Box (strictly outside grate sweep & within |x| <= 0.996)
    if (hasSideConduit) {
        const boxW = 0.20;
        const boxH = 0.15;
        const boxD = 0.34;
        const jBox = markNamedPart(makeMesh('conduit_junction_box', makeRecessedPanel(boxW, boxH, boxD, 0.024, 0.018, 0.008, { upAxis: '-x' }), matFrame));
        jBox.position.set(0.84, boxH * 0.5 - 0.012, -0.36);
        animGroup.add(jBox);

        const jCap = makeMesh('conduit_junction_cap', makeRoundedBox(boxW + 0.018, 0.024, boxD + 0.018, 0.008, 1, smooth), matSteel);
        jCap.position.set(0.84, boxH - 0.008, -0.36);
        animGroup.add(jCap);

        const statusLed = makeMesh('conduit_status_led', makeRoundedBox(0.018, 0.018, 0.14, 0.004, 1, 2.2), matEmissive, false);
        statusLed.position.set(0.736, boxH - 0.034, -0.36);
        animGroup.add(statusLed);

        const fwdPipeGeo = makeTaperedTube([[0.84, 0.055, -0.20], [0.84, 0.055, 0.22], [0.84, -0.02, 0.28]], L.rConduit, 14, 10);
        const fwdPipe = markNamedPart(makeMesh('conduit_pipe_fwd', fwdPipeGeo, matBrass));
        const aftPipeGeo = makeTaperedTube([[0.84, 0.055, -0.52], [0.84, 0.055, -0.78], [0.84, -0.02, -0.84]], L.rConduit, 14, 10);
        const aftPipe = markNamedPart(makeMesh('conduit_pipe_aft', aftPipeGeo, matBrass));
        animGroup.add(fwdPipe, aftPipe);
        fwdPipeGeo.dispose();
        aftPipeGeo.dispose();

        const collarGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.036, 10);
        for (const [ci, cz] of [[1, 0.28], [2, -0.84]]) {
            const collar = makeMesh(`conduit_collar_${ci}`, collarGeo, matSteel);
            collar.position.set(0.84, 0.006, cz);
            animGroup.add(collar);
        }
        collarGeo.dispose();
    }

    // 6. Standard Modular 2m & Hinge Mechanism Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('interior_socket', animGroup, [0, -L.trenchDepth + 0.08, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, 0.012, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_deck_main', type: 'box', parentNode: animGroup,
        center: [0, -L.trenchDepth * 0.5, 0], halfExtents: [1.0, L.trenchDepth * 0.5, 1.0], layer: 'architecture'
    });
    addAutoCollider(lidOff, { name: 'col_grate_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}