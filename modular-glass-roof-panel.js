// Asset: modular_glass_roof_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m grid-locked architectural glass skylight roof tile with hinged vent hatch,
// telescoping actuators, structural mullions, underside tie-rods, and optional solar louvers.

export const meta = {
    id: 'modular_glass_roof_panel',
    name: 'Modular Glass Roof Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_skylight_vent', 'tiling_roof', 'daylight_transmissive'],
    sceneTags: ['modular', 'roof', 'glass', 'skylight', 'architecture', 'modern', 'greenhouse', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'architectural_slate', options: ['architectural_slate', 'botanical_bronze', 'alpine_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.24, min: 0.08, max: 0.42, step: 0.02 },
        mullionCount: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double', 'triple'] },
        hasSolarLouvers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Slate Skylight Louvered',
            values: { colorway: 'architectural_slate', accentColor: '', roofPitch: 0.24, mullionCount: 'double', hasSolarLouvers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Flush White Panel',
            values: { colorway: 'alpine_white', accentColor: '', roofPitch: 0.08, mullionCount: 'single', hasSolarLouvers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Steep Bronze Open Atrium',
            values: { colorway: 'botanical_bronze', accentColor: '', roofPitch: 0.42, mullionCount: 'triple', hasSolarLouvers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Cove Lit Vent',
            values: { colorway: 'architectural_slate', accentColor: '#00E5FF', roofPitch: 0.28, mullionCount: 'double', hasSolarLouvers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'High Bronze Conservatory',
            values: { colorway: 'botanical_bronze', accentColor: '#FF9E2C', roofPitch: 0.34, mullionCount: 'triple', hasSolarLouvers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_glass_curtain_wall', 'modular_steel_corner_column', 'modular_roof_gutter_trim', 'modular_atrium_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, buildTelescopingPiston, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['architectural_slate', 'botanical_bronze', 'alpine_white'], 'architectural_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.08, 0.42, 0.24);
    const mullionCount = pick(options.mullionCount, ['single', 'double', 'triple'], 'double');
    const hasSolarLouvers = options.hasSolarLouvers !== undefined ? Boolean(options.hasSolarLouvers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, mullionCount, hasSolarLouvers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const PALETTES = {
        architectural_slate: {
            frame: '#525964', trim: '#2E343D', metal: '#A6B3C2', chrome: '#D5DEE8',
            glass: '#8FD3F4', led: '#00E5FF', plateBg: '#232830', plateInk: '#DCE6F2'
        },
        botanical_bronze: {
            frame: '#4B443E', trim: '#2E2824', metal: '#B88D56', chrome: '#DEC298',
            glass: '#9EE0D4', led: '#FF9E2C', plateBg: '#26211D', plateInk: '#F0DEC0'
        },
        alpine_white: {
            frame: '#D6DCE3', trim: '#596370', metal: '#8E9BAA', chrome: '#DCE4EC',
            glass: '#A4DCF8', led: '#38BDF8', plateBg: '#3A424D', plateInk: '#F2F6FA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.architectural_slate;
    const ledHex = resolveHex(accentColor, pal.led);

    const mullionNum = mullionCount === 'single' ? 1 : (mullionCount === 'triple' ? 3 : 2);
    const beamW = 0.14;
    const frameH = 0.16;
    const innerSpan = 2.0 - beamW * 2;
    const runZ = innerSpan * 0.5;
    const slopeAngle = Math.atan2(roofPitch, runZ);
    const slopeLen = Math.hypot(runZ, roofPitch);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        beamW,
        frameH,
        innerSpan,
        runZ,
        roofPitch,
        ridgeY: frameH + roofPitch,
        totalH: frameH + roofPitch + 0.08,
        slopeAngle,
        slopeLen,
        ventW: 1.04,
        ventSashT: 0.044,
        glassT: 0.014,
        mullionNum,
        hasSolarLouvers
    });

    const matFrame = makeMat('mat_roof_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.85, metalness: 0.06,
        microKind: 'panel_lines', aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_roof_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.14,
        microKind: 'rubber', aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_roof_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_roof_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_roof_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_roof_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.plateBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.led;
        ctx.fillRect(20, 22, 14, h - 44);
        ctx.fillStyle = pal.plateInk;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('OP3D-SKY 2000 // GLAZING MODULE', 52, 54, w - 76);
        ctx.font = '20px monospace';
        ctx.fillText('GRID: 2.00M LOCKED   LOAD: 1.8 kN/M2', 52, 92, w - 76);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.architectural_slate;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_roof_frame) matByName.mat_roof_frame.color.set(p.frame);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_chrome) matByName.mat_roof_chrome.color.set(p.chrome);
        if (matByName.mat_roof_glass) matByName.mat_roof_glass.color.set(p.glass);
        if (matByName.mat_roof_led) {
            matByName.mat_roof_led.color.set(glow);
            setDayEmissive(matByName.mat_roof_led, glow, 0.25);
            setNightEmissive(matByName.mat_roof_led, glow, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m Perimeter Curb Frame (non-overlapping butt joints, flat mating faces)
    const sideCurbGeo = makeRoundedBox(L.beamW, L.frameH, L.tileD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`curb_beam_${tag}`, sideCurbGeo, matFrame));
        curb.position.set(sgn * (1.0 - L.beamW * 0.5), L.frameH * 0.5, 0);
        animGroup.add(curb);
    }
    sideCurbGeo.dispose();

    const fbCurbGeo = makeRoundedBox(L.innerSpan, L.frameH, L.beamW, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const curbFront = markNamedPart(makeMesh('curb_beam_front', fbCurbGeo, matFrame));
    curbFront.position.set(0, L.frameH * 0.5, 1.0 - L.beamW * 0.5);
    const curbBack = markNamedPart(makeMesh('curb_beam_back', fbCurbGeo, matFrame));
    curbBack.position.set(0, L.frameH * 0.5, -(1.0 - L.beamW * 0.5));
    animGroup.add(curbFront, curbBack);
    fbCurbGeo.dispose();

    mountSurfaceDecal('spec_plate_decal', curbFront, matSpecPlate, [0.42, 0.105], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.46, 0], clampToHost: true
    });

    // 2. Stepped Interior Rain-Gutter & Thermal-Break Ledges (strictly inset inside innerSpan)
    const ledgeW = 0.042;
    const ledgeH = 0.056;
    const sideLedgeGeo = makeRoundedBox(ledgeW, ledgeH, L.innerSpan, 0.008, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ledge = makeMesh(`gutter_ledge_${tag}`, sideLedgeGeo, matTrim);
        ledge.position.set(sgn * (L.innerSpan * 0.5 - ledgeW * 0.5), L.frameH - ledgeH * 0.5 - 0.012, 0);
        animGroup.add(ledge);

        const ledStrip = makeMesh(`cove_led_${tag}`, makeRoundedBox(0.016, 0.018, L.innerSpan - 0.16, 0.004, 1, 2.4), matLed, false);
        ledStrip.position.set(sgn * (L.innerSpan * 0.5 - ledgeW - 0.010), L.frameH - ledgeH - 0.004, 0);
        animGroup.add(ledStrip);
    }
    sideLedgeGeo.dispose();

    const fbLedgeGeo = makeRoundedBox(L.innerSpan - ledgeW * 2, ledgeH, ledgeW, 0.008, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const ledge = makeMesh(`gutter_ledge_${tag}`, fbLedgeGeo, matTrim);
        ledge.position.set(0, L.frameH - ledgeH * 0.5 - 0.012, sgn * (L.innerSpan * 0.5 - ledgeW * 0.5));
        animGroup.add(ledge);
    }
    fbLedgeGeo.dispose();

    // 3. Corner Structural Gusset Plates (inset >= 0.012m from ±1.000m mating planes)
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, 1, 2.5));
    const rBolt = 0.010;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const gx = sx * 0.92;
            const gz = sz * 0.92;
            const gusset = makeMesh(`corner_gusset_${tag}`, gussetGeo, matMetal);
            gusset.position.set(gx, L.frameH + 0.011, gz);
            const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(gx, L.frameH + 0.026, gz);
            animGroup.add(gusset, bolt);
        }
    }
    gussetGeo.dispose();

    // 4. Gable End Spandrels & Central Structural Ridge Assembly
    const spandrelPts = [
        [-L.runZ - 0.02, 0],
        [L.runZ + 0.02, 0],
        [0.04, L.roofPitch],
        [-0.04, L.roofPitch]
    ];
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, 0.056, 0.008, { axis: 'x', cornerRadius: 0.006 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`gable_spandrel_${tag}`, spandrelGeo, matTrim));
        spandrel.position.set(sgn * (L.innerSpan * 0.5 + 0.028), L.frameH, 0);
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh('ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.14, 0.052, 0.072, 0.008, 1, smoothVal)), matTrim));
    ridgeBeam.position.set(0, L.ridgeY - 0.014, 0);
    const ridgeCap = markNamedPart(makeMesh('ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.16, 0.024, 0.096, 0.007, 1, 2.5)), matMetal));
    ridgeCap.position.set(0, L.ridgeY + 0.022, 0);
    animGroup.add(ridgeBeam, ridgeCap);

    for (let i = 0; i < 4; i++) {
        const bx = -0.72 + i * 0.48;
        const rBoltMesh = makeMesh(`ridge_bolt_${i + 1}`, boltGeo, matChrome);
        rBoltMesh.position.set(bx, L.ridgeY + 0.038, 0);
        animGroup.add(rBoltMesh);
    }

    // 5. Underside Structural Tension Tie-Rods & Turnbuckles (visible from interior & through glass)
    const rRod = 0.011;
    const turnbuckleGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.14, 8);
    turnbuckleGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, rz] of [-0.42, 0.42].entries()) {
        const rod = makeStrutBetween(`tie_rod_${idx + 1}`, [-L.innerSpan * 0.5 - 0.02, 0.075, rz], [L.innerSpan * 0.5 + 0.02, 0.075, rz], rRod, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup });
        markNamedPart(rod);
        const tb = makeMesh(`tie_turnbuckle_${idx + 1}`, turnbuckleGeo, matChrome);
        tb.position.set(0, 0.075, rz);
        animGroup.add(tb);
    }
    turnbuckleGeo.dispose();

    // 6. Rear (-Z) Fixed Glazing Slope + Structural Mullions & Clamping Caps
    const rearSlopeGroup = new THREE.Group();
    rearSlopeGroup.name = 'rear_slope_assembly';
    rearSlopeGroup.position.set(0, L.ridgeY - 0.008, 0);
    rearSlopeGroup.rotation.x = -L.slopeAngle;
    animGroup.add(rearSlopeGroup);

    const rearGlass = markNamedPart(makeMesh('glass_rear_main', makeRoundedBox(L.innerSpan - 0.02, L.glassT, L.slopeLen - 0.03, 0.003, 1, 2.2), matGlass, false));
    rearGlass.position.set(0, 0, -L.slopeLen * 0.5);
    rearSlopeGroup.add(rearGlass);

    const mullionGeo = makeRoundedBox(0.038, 0.040, L.slopeLen - 0.01, 0.006, 1, smoothVal);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.014, L.slopeLen - 0.02, 0.004, 1, 2.5));
    for (let i = 0; i < L.mullionNum; i++) {
        const u = (i + 1) / (L.mullionNum + 1);
        const mx = -L.innerSpan * 0.5 + u * L.innerSpan;
        const mul = makeMesh(`rear_mullion_${i + 1}`, mullionGeo, matTrim);
        mul.position.set(mx, -0.012, -L.slopeLen * 0.5);
        const cap = makeMesh(`rear_cap_${i + 1}`, capGeo, matMetal);
        cap.position.set(mx, 0.016, -L.slopeLen * 0.5);
        const b1 = makeMesh(`rear_cap_bolt_${i + 1}_a`, boltGeo, matChrome);
        b1.position.set(mx, 0.026, -L.slopeLen * 0.25);
        const b2 = makeMesh(`rear_cap_bolt_${i + 1}_b`, boltGeo, matChrome);
        b2.position.set(mx, 0.026, -L.slopeLen * 0.75);
        rearSlopeGroup.add(mul, cap, b1, b2);
    }

    // 7. Front (+Z) Fixed Sidelights & Hollow Operable Skylight Vent Bay
    const frontSlopeGroup = new THREE.Group();
    frontSlopeGroup.name = 'front_slope_fixed';
    frontSlopeGroup.position.set(0, L.ridgeY - 0.008, 0);
    frontSlopeGroup.rotation.x = L.slopeAngle;
    animGroup.add(frontSlopeGroup);

    const sideLightW = (L.innerSpan - L.ventW) * 0.5 - 0.02;
    const sideGlassGeo = makeRoundedBox(sideLightW, L.glassT, L.slopeLen - 0.03, 0.003, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sg = markNamedPart(makeMesh(`glass_front_${tag}`, sideGlassGeo, matGlass, false));
        sg.position.set(sgn * (L.ventW * 0.5 + 0.02 + sideLightW * 0.5), 0, L.slopeLen * 0.5);
        const cheek = makeMesh(`vent_cheek_${tag}`, mullionGeo, matTrim);
        cheek.position.set(sgn * (L.ventW * 0.5 + 0.019), -0.012, L.slopeLen * 0.5);
        const cheekCap = makeMesh(`vent_cheek_cap_${tag}`, capGeo, matMetal);
        cheekCap.position.set(sgn * (L.ventW * 0.5 + 0.019), 0.016, L.slopeLen * 0.5);
        frontSlopeGroup.add(sg, cheek, cheekCap);
    }
    sideGlassGeo.dispose();
    mullionGeo.dispose();
    capGeo.dispose();

    const ventSill = makeMesh('vent_sill_front', makeRoundedBox(L.ventW, 0.036, 0.044, 0.006, 1, smoothVal), matTrim);
    ventSill.position.set(0, -0.010, L.slopeLen - 0.026);
    frontSlopeGroup.add(ventSill);

    // 8. Hinged Skylight Vent Hatch (`lid_pivot` zeroed at upper-rear ridge rim Z <= 0, `-X` opens upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.ridgeY + 0.012, -0.005], {
        role: 'skylight_vent_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

    const ventSashCarrier = new THREE.Group();
    ventSashCarrier.name = 'vent_sash_carrier';
    ventSashCarrier.position.set(0, -0.014, 0.005);
    ventSashCarrier.rotation.x = L.slopeAngle;
    lidOff.add(ventSashCarrier);

    const sashLen = L.slopeLen - 0.04;
    const sashRailW = 0.046;
    const sashW = L.ventW - 0.012;
    const sashSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(sashRailW, L.ventSashT, sashLen, 0.008, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`vent_sash_${tag}`, sashSideGeo, matMetal));
        rail.position.set(sgn * (sashW * 0.5 - sashRailW * 0.5), 0.016, 0.02 + sashLen * 0.5);
        ventSashCarrier.add(rail);

        const hingeKnuckle = makeMesh(`vent_hinge_${tag}`, makeRoundedBox(0.064, 0.030, 0.042, 0.006, 1, 2.4), matChrome);
        hingeKnuckle.position.set(sgn * (sashW * 0.34), 0.024, 0.018);
        ventSashCarrier.add(hingeKnuckle);
    }
    sashSideGeo.dispose();

    const sashCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(sashW - sashRailW * 2, L.ventSashT, sashRailW, 0.008, 1, smoothVal));
    const sashTop = makeMesh('vent_sash_top', sashCrossGeo, matMetal);
    sashTop.position.set(0, 0.016, 0.02 + sashRailW * 0.5);
    const sashBot = makeMesh('vent_sash_bot', sashCrossGeo, matMetal);
    sashBot.position.set(0, 0.016, 0.02 + sashLen - sashRailW * 0.5);
    ventSashCarrier.add(sashTop, sashBot);
    sashCrossGeo.dispose();

    const ventGlass = markNamedPart(makeMesh('vent_sash_glass', makeRoundedBox(sashW - sashRailW * 2 + 0.01, L.glassT, sashLen - sashRailW * 2 + 0.01, 0.003, 1, 2.2), matGlass, false));
    ventGlass.position.set(0, 0.016, 0.02 + sashLen * 0.5);
    ventSashCarrier.add(ventGlass);

    if (L.mullionNum >= 2) {
        const ventCenterBar = makeMesh('vent_sash_mullion', makeRoundedBox(0.026, 0.028, sashLen - sashRailW * 2, 0.005, 1, 2.4), matTrim);
        ventCenterBar.position.set(0, 0.014, 0.02 + sashLen * 0.5);
        ventSashCarrier.add(ventCenterBar);
    }

    const latchHandle = markNamedPart(makeMesh('vent_latch_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.026, 0.036, 0.006, 1, 2.5)), matChrome));
    latchHandle.position.set(0, -0.014, 0.02 + sashLen - sashRailW * 0.5);
    ventSashCarrier.add(latchHandle);

    // 9. Twin Telescoping Pneumatic Vent Actuators (coupled `look_at_pair` between curb sill and vent sash)
    const rPiston = 0.014;
    const sAttach = 0.56 * sashLen;
    const attachLocalZ = 0.005 + sAttach * Math.cos(L.slopeAngle) - 0.014 * Math.sin(L.slopeAngle);
    const attachLocalY = -0.014 - sAttach * Math.sin(L.slopeAngle) - 0.014 * Math.cos(L.slopeAngle);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.ventW * 0.5 - 0.065);
        buildTelescopingPiston(
            `vent_actuator_${tag}`,
            animGroup, [px, L.frameH - 0.024, L.runZ - 0.14],
            lidOff, [px, attachLocalY, attachLocalZ],
            [rPiston, rPiston * 0.62],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.012, maxStrokeRatio: 2.3 }
        );
    }

    // 10. Optional Exterior Architectural Solar Louver Bank & Asymmetric Weather Sensor Pod (rear -Z slope)
    if (L.hasSolarLouvers) {
        const louverW = L.innerSpan - 0.18;
        const louverBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW, 0.014, 0.095, 0.004, 1, 2.4));
        const louverStanchionGeo = makeRoundedBox(0.032, 0.095, L.slopeLen - 0.14, 0.006, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`louver_carrier_${tag}`, louverStanchionGeo, matTrim);
            rail.position.set(sgn * (louverW * 0.5 + 0.018), 0.068, -L.slopeLen * 0.5);
            rearSlopeGroup.add(rail);
        }
        louverStanchionGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const frac = 0.18 + i * 0.21;
            const blade = markNamedPart(makeMesh(`solar_louver_blade_${i + 1}`, louverBladeGeo, matMetal));
            blade.position.set(0, 0.095, -L.slopeLen * frac);
            blade.rotation.x = 0.42;
            rearSlopeGroup.add(blade);
        }
        louverBladeGeo.dispose();

        // Hero asymmetric weather/daylight sensor pod on left-rear curb corner
        const sensorBase = markNamedPart(makeMesh('weather_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.068, 0.10, 0.012, 2, 2.4)), matTrim));
        sensorBase.position.set(0.76, L.frameH + 0.034, -0.92);
        const sensorDome = makeMesh('weather_sensor_dome', new THREE.SphereGeometry(0.032, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        sensorDome.position.set(0.76, L.frameH + 0.066, -0.92);
        const sensorLed = makeMesh('weather_sensor_led', new THREE.CylinderGeometry(0.012, 0.012, 0.010, 8), matLed, false);
        sensorLed.position.set(0.76, L.frameH + 0.068, -0.865);
        sensorLed.rotation.x = Math.PI * 0.5;
        animGroup.add(sensorBase, sensorDome, sensorLed);
    }

    boltGeo.dispose();

    // 11. Modular 2m Grid Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.ridgeY + 0.036, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_curb', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.frameH * 0.5, 0], halfExtents: [1.0, L.frameH * 0.5, 1.0]
    });
    addCollider({
        name: 'col_slope_rear', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.frameH + L.roofPitch * 0.5, -L.runZ * 0.5],
        rot: [-L.slopeAngle, 0, 0],
        halfExtents: [L.innerSpan * 0.5, 0.04, L.slopeLen * 0.5]
    });
    addCollider({
        name: 'col_vent_sash', type: 'box', parentNode: lidOff, layer: 'mechanism',
        center: [0, -L.roofPitch * 0.5, L.runZ * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.ventW * 0.5, 0.03, L.slopeLen * 0.5]
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}