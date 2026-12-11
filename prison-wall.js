// Asset: prison_wall | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular reinforced-concrete prison perimeter wall with barred observation slit,
// configurable razor-wire coil / anti-climb bars / clean coping, and caged security floodlight.

export const meta = {
    id: 'prison_wall',
    name: 'Prison Security Wall',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'security_perimeter'],
    sceneTags: ['prison', 'wall', 'concrete', 'modular', 'security', 'barbed_wire', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_grey', options: ['concrete_grey', 'weathered_slate', 'sandstone_penitentiary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'razor_coil', options: ['razor_coil', 'angled_bars', 'clean_cap'] },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Max-Security Razor Wall', values: { colorway: 'concrete_grey', accentColor: '', wallHeight: 3.0, topTrimStyle: 'razor_coil', hasSecurityLight: true, nightMode: false } },
        compact_min: { label: 'Low Bare Concrete Wall', values: { colorway: 'concrete_grey', accentColor: '', wallHeight: 2.6, topTrimStyle: 'clean_cap', hasSecurityLight: false, nightMode: false } },
        grand_max: { label: 'Tall Slate Perimeter', values: { colorway: 'weathered_slate', accentColor: '', wallHeight: 3.6, topTrimStyle: 'razor_coil', hasSecurityLight: true, nightMode: false } },
        night_or_state: { label: 'Night Lockdown Patrol', values: { colorway: 'weathered_slate', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'razor_coil', hasSecurityLight: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Penitentiary Bars', values: { colorway: 'sandstone_penitentiary', accentColor: '#FF5A36', wallHeight: 3.0, topTrimStyle: 'angled_bars', hasSecurityLight: false, nightMode: false } }
    },
    relatedAssets: ['prison_cell_door', 'prison_watchtower', 'prison_courtyard_bench', 'prison_searchlight_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_grey', 'weathered_slate', 'sandstone_penitentiary'], 'concrete_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['razor_coil', 'angled_bars', 'clean_cap'], 'razor_coil');
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSecurityLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        concrete_grey: {
            concrete: '#7D848E',
            trim: '#565D67',
            darkSteel: '#353C45',
            brightSteel: '#AEB9C5',
            hazard: '#D8A334',
            lamp: '#FF9E2C'
        },
        weathered_slate: {
            concrete: '#5E6673',
            trim: '#424954',
            darkSteel: '#2B313A',
            brightSteel: '#9AA6B4',
            hazard: '#C98E2B',
            lamp: '#FF9E2C'
        },
        sandstone_penitentiary: {
            concrete: '#B7A082',
            trim: '#877259',
            darkSteel: '#3B3937',
            brightSteel: '#A8A49E',
            hazard: '#D46834',
            lamp: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_grey;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const weath = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        dadoD: 0.39,
        corniceD: 0.41,
        pilasterX: 0.78,
        pilasterW: 0.22,
        pilasterD: 0.43,
        windowW: 0.86,
        windowH: 0.44,
        windowY: wallHeight - 0.68,
        rBar: 0.011,
        rWire: 0.007,
        rCoil: 0.16,
        rConduit: 0.014,
        rBulb: 0.042
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftMidY = L.dadoH + shaftH * 0.5;

    const matConcrete = makeMat('mat_prison_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: weath,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_prison_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: weath,
        aoYRange: [0, L.wallH]
    });
    const matDarkSteel = makeMat('mat_prison_dark_steel', 'metal_hardware', {
        color: pal.darkSteel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: weath
    });
    const matBrightSteel = makeMat('mat_prison_bright_steel', 'metal_hardware', {
        color: pal.brightSteel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_prison_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.52,
        metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_prison_lamp_glass', 'glass_clear', {
        color: '#DDF2FF',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_prison_lamp_core', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.8,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_prison_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D8A334';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D8A334';
        ctx.fillRect(18, 18, w - 36, 56);
        for (let i = -h; i < w + h; i += 36) {
            ctx.fillStyle = '#1E2228';
            ctx.beginPath();
            ctx.moveTo(i, 18);
            ctx.lineTo(i + 16, 18);
            ctx.lineTo(i - 12, 74);
            ctx.lineTo(i - 28, 74);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, 118, w - 48);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR 04', w * 0.5, 168, w - 48);
        ctx.fillStyle = '#D8A334';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTHORIZED ONLY', w * 0.5, 214, w - 48);
    }, {
        width: 256,
        height: 256,
        roughness: 0.58,
        metalness: 0.06,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_grey;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_prison_concrete) matByName.mat_prison_concrete.color.set(p.concrete);
        if (matByName.mat_prison_trim) matByName.mat_prison_trim.color.set(p.trim);
        if (matByName.mat_prison_dark_steel) matByName.mat_prison_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_prison_bright_steel) matByName.mat_prison_bright_steel.color.set(p.brightSteel);
        if (matByName.mat_prison_hazard) matByName.mat_prison_hazard.color.set(p.hazard);
        if (matByName.mat_prison_lamp_core) {
            matByName.mat_prison_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_prison_lamp_core, lHex, 0.25);
            setNightEmissive(matByName.mat_prison_lamp_core, lHex, 1.8);
        }
    });

    // --- 1. Primary 3-Tier Seamless 2.000m Concrete Wall (Dado + Core Shaft + Cornice) ---
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const wallShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    wallShaft.position.set(0, shaftMidY, 0);
    animGroup.add(wallShaft);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // --- 2. Secondary Reinforced Concrete Pilasters (strictly inboard of |x| <= 0.89m) ---
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH, L.pilasterD, 0.014, 1, smoothVal));
    const pilasterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, 0.085, L.pilasterD + 0.032, 0.012, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, shaftMidY, 0);
        animGroup.add(pilaster);

        const baseCollar = makeMesh(`pilaster_base_${tag}`, pilasterCollarGeo, matDarkSteel);
        baseCollar.position.set(px, L.dadoH + 0.045, 0);
        animGroup.add(baseCollar);

        const topCollar = makeMesh(`pilaster_cap_${tag}`, pilasterCollarGeo, matDarkSteel);
        topCollar.position.set(px, L.wallH - L.corniceH - 0.045, 0);
        animGroup.add(topCollar);
    }
    pilasterGeo.dispose();
    pilasterCollarGeo.dispose();

    // --- 3. Front Recessed Barred Observation Slit (+Z) ---
    const winDepth = 0.072;
    const winZ = L.wallD * 0.5 + winDepth * 0.5;
    const winFrame = markNamedPart(makeMesh(
        'obs_window_frame',
        makeRecessedPanel(L.windowW, L.windowH, winDepth, 0.055, 0.048, 0.010),
        matTrim
    ));
    winFrame.position.set(0, L.windowY, winZ);
    animGroup.add(winFrame);

    const winBacking = makeMesh(
        'obs_window_backing',
        makeRoundedBox(L.windowW - 0.115, L.windowH - 0.115, 0.014, 0.004, 1, 2.4),
        matDarkSteel
    );
    winBacking.position.set(0, L.windowY, L.wallD * 0.5 + 0.028);
    animGroup.add(winBacking);

    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.windowH - 0.09, 8);
    const barCount = 5;
    const barSpan = L.windowW - 0.18;
    for (let i = 0; i < barCount; i++) {
        const bx = -barSpan * 0.5 + (barSpan * i) / (barCount - 1);
        const bar = makeMesh(`obs_bar_${i + 1}`, barGeo, matBrightSteel);
        bar.position.set(bx, L.windowY, L.wallD * 0.5 + 0.048);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const tieBar = makeMesh(
        'obs_tie_bar',
        makeRoundedBox(L.windowW - 0.10, 0.024, 0.016, 0.005, 1, 2.4),
        matDarkSteel
    );
    tieBar.position.set(0, L.windowY, L.wallD * 0.5 + 0.062);
    animGroup.add(tieBar);

    // --- 4. Rear Recessed Utility Maintenance Bay (-Z, back_34 visual richness) ---
    const rearPanelD = 0.064;
    const rearRecess = markNamedPart(makeMesh(
        'back_recess_panel',
        makeRecessedPanel(0.68, 0.88, rearPanelD, 0.05, 0.042, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearRecess.position.set(-0.08, L.dadoH + 0.62, -L.wallD * 0.5 - rearPanelD * 0.5);
    animGroup.add(rearRecess);

    const rearHatch = makeMesh(
        'back_hatch_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.74, 0.024, 0.008, 1, 2.5)),
        matDarkSteel
    );
    rearHatch.position.set(-0.08, L.dadoH + 0.62, -L.wallD * 0.5 - 0.036);
    animGroup.add(rearHatch);

    const rearHandle = makeMesh(
        'back_hatch_handle',
        makeRoundedBox(0.032, 0.14, 0.036, 0.007, 1, 2.5),
        matBrightSteel
    );
    rearHandle.position.set(0.11, L.dadoH + 0.62, -L.wallD * 0.5 - 0.058);
    animGroup.add(rearHandle);

    // --- 5. Tertiary Concrete Relief Blocks & Form-Tie Bolts (Anti-Tiling Rhythm) ---
    const reliefSpecs = [
        [-0.36, L.dadoH + 0.42, L.wallD * 0.5 + 0.009, 0.34, 0.16],
        [0.32, L.dadoH + 0.76, L.wallD * 0.5 + 0.009, 0.28, 0.15],
        [0.34, L.dadoH + 1.32, -L.wallD * 0.5 - 0.009, 0.32, 0.16]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [rx, ry, rz, rw, rh] = reliefSpecs[i];
        const block = makeMesh(`wall_relief_block_${i + 1}`, makeRoundedBox(rw, rh, 0.022, 0.007, 1, 2.4), matTrim);
        block.position.set(rx, ry, rz);
        animGroup.add(block);
    }

    const tieBoltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 8);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    const tiePositions = [
        [-0.50, L.dadoH + 0.92, L.wallD * 0.5 + 0.008],
        [0.50, L.dadoH + 0.92, L.wallD * 0.5 + 0.008],
        [-0.50, L.dadoH + 1.54, -L.wallD * 0.5 - 0.008],
        [0.50, L.dadoH + 1.54, -L.wallD * 0.5 - 0.008]
    ];
    for (let i = 0; i < tiePositions.length; i++) {
        const [tx, ty, tz] = tiePositions[i];
        const bolt = makeMesh(`wall_form_tie_${i + 1}`, tieBoltGeo, matDarkSteel);
        bolt.position.set(tx, ty, tz);
        animGroup.add(bolt);
    }
    tieBoltGeo.dispose();

    // --- 6. Configurable Top Security Trim (strictly within |x| <= 0.96m) ---
    if (topTrimStyle === 'razor_coil') {
        const postXs = [-0.78, 0, 0.78];
        const armBaseY = L.wallH - 0.02;
        const armTopY = L.wallH + 0.42;
        const armSpreadZ = 0.20;
        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const basePlate = makeMesh(`razor_post_base_${i + 1}`, makeRoundedBox(0.11, 0.032, 0.14, 0.006, 1, 2.4), matDarkSteel);
            basePlate.position.set(px, L.wallH + 0.012, 0);
            animGroup.add(basePlate);

            makeStrutBetween(`razor_arm_f_${i + 1}`, [px, armBaseY, 0], [px, armTopY, armSpreadZ], [0.018, 0.014], matDarkSteel, { embed: 0.012, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`razor_arm_b_${i + 1}`, [px, armBaseY, 0], [px, armTopY, -armSpreadZ], [0.018, 0.014], matDarkSteel, { embed: 0.012, radialSeg: 8, parent: animGroup });
        }

        const wireGeo = new THREE.CylinderGeometry(L.rWire, L.rWire, 1.92, 6);
        wireGeo.rotateZ(Math.PI * 0.5);
        for (const [wi, wz] of [[1, armSpreadZ], [2, -armSpreadZ]]) {
            const wire = makeMesh(`razor_tension_wire_${wi}`, wireGeo, matBrightSteel);
            wire.position.set(0, armTopY - 0.02, wz);
            animGroup.add(wire);
        }
        wireGeo.dispose();

        const coilPts = [];
        const coilSteps = 64;
        const coilTurns = 7.5;
        const coilStartX = -0.94;
        const coilEndX = 0.94;
        const coilCenterY = L.wallH + 0.25;
        for (let i = 0; i <= coilSteps; i++) {
            const t = i / coilSteps;
            const ang = t * Math.PI * 2 * coilTurns;
            const cx = coilStartX + (coilEndX - coilStartX) * t;
            const cy = coilCenterY + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * L.rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rWire * 1.15, 72, 6, { capEnds: true });
        const coilMesh = markNamedPart(makeMesh('razor_wire_coil', coilGeo, matBrightSteel));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        const barbGeo = makeBeveledExtrude([[-0.018, 0], [0, 0.026], [0.018, 0], [0, -0.026]], 0.008, 0.002, { axis: 'z', cornerRadius: 0.002 });
        for (let i = 4; i < coilPts.length - 3; i += 6) {
            const pt = coilPts[i];
            const barb = makeMesh(`razor_barb_${i}`, barbGeo, matBrightSteel);
            barb.position.set(pt[0], pt[1], pt[2]);
            barb.rotation.y = (i % 2 === 0 ? 0.45 : -0.45);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    } else if (topTrimStyle === 'angled_bars') {
        const railY1 = L.wallH + 0.14;
        const railY2 = L.wallH + 0.36;
        const railZ1 = 0.06;
        const railZ2 = 0.18;
        const barRailGeo = makeRoundedBox(1.88, 0.028, 0.028, 0.006, 1, 2.4);
        const lowRail = markNamedPart(makeMesh('anti_climb_rail_low', barRailGeo, matDarkSteel));
        lowRail.position.set(0, railY1, railZ1);
        const highRail = makeMesh('anti_climb_rail_high', barRailGeo, matDarkSteel);
        highRail.position.set(0, railY2, railZ2);
        animGroup.add(lowRail, highRail);
        barRailGeo.dispose();

        const picketCount = 7;
        for (let i = 0; i < picketCount; i++) {
            const px = -0.84 + (1.68 * i) / (picketCount - 1);
            makeStrutBetween(`anti_climb_picket_${i + 1}`, [px, L.wallH - 0.02, -0.02], [px, L.wallH + 0.48, 0.24], [0.016, 0.008], matBrightSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`anti_climb_brace_${tag}`, [sgn * 0.78, L.wallH - 0.02, -0.14], [sgn * 0.78, railY2, railZ2], [0.016, 0.014], matDarkSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
        }
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.068, L.corniceD - 0.06, 0.012, 1, smoothVal));
        for (let i = 0; i < 3; i++) {
            const cx = -0.62 + i * 0.62;
            const coping = makeMesh(`coping_block_${i + 1}`, copingGeo, matConcrete);
            coping.position.set(cx, L.wallH + 0.032, 0);
            animGroup.add(coping);
        }
        copingGeo.dispose();
    }

    // --- 7. Optional Security Floodlight, Conduit, Junction Box & Warning Sign ---
    if (hasSecurityLight) {
        const lightX = 0.40;
        const lightY = L.wallH - L.corniceH - 0.16;
        const frontZ = L.wallD * 0.5;

        const mountPlate = markNamedPart(makeMesh('security_lamp_plate', makeRoundedBox(0.14, 0.16, 0.028, 0.006, 1, 2.5), matDarkSteel));
        mountPlate.position.set(lightX, lightY, frontZ + 0.012);
        animGroup.add(mountPlate);

        makeStrutBetween('security_lamp_arm', [lightX, lightY, frontZ + 0.01], [lightX, lightY + 0.04, frontZ + 0.19], [0.016, 0.014], matDarkSteel, { embed: 0.012, radialSeg: 8, parent: animGroup });

        const lampHood = markNamedPart(makeMesh('security_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.13, 0.15, 0.016, 2, 2.5)), matHazard));
        lampHood.position.set(lightX, lightY + 0.04, frontZ + 0.24);
        lampHood.rotation.x = 0.34;
        animGroup.add(lampHood);

        const lampCore = markNamedPart(makeMesh('security_lamp_core', new THREE.SphereGeometry(L.rBulb, 12, 10), matEmissive, false));
        lampCore.position.set(lightX, lightY + 0.015, frontZ + 0.255);
        animGroup.add(lampCore);

        const lampGlass = makeMesh('security_lamp_glass', makeRoundedBox(0.18, 0.085, 0.028, 0.008, 1, 2.4), matGlass, false);
        lampGlass.position.set(lightX, lightY - 0.005, frontZ + 0.275);
        lampGlass.rotation.x = 0.34;
        animGroup.add(lampGlass);

        const cageBarGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.19, 6);
        cageBarGeo.rotateZ(Math.PI * 0.5);
        for (const [ci, dy] of [[1, -0.025], [2, 0.015]]) {
            const cbar = makeMesh(`security_lamp_cage_${ci}`, cageBarGeo, matBrightSteel);
            cbar.position.set(lightX, lightY + dy, frontZ + 0.295);
            animGroup.add(cbar);
        }
        cageBarGeo.dispose();

        const jboxX = 0.54;
        const jboxY = L.dadoH + 1.02;
        const jbox = markNamedPart(makeMesh('conduit_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.068, 0.008, 1, 2.5)), matDarkSteel));
        jbox.position.set(jboxX, jboxY, frontZ + 0.032);
        animGroup.add(jbox);

        const conduitPts = [
            [lightX, lightY - 0.04, frontZ + 0.022],
            [jboxX, lightY - 0.04, frontZ + 0.022],
            [jboxX, jboxY + 0.06, frontZ + 0.022],
            [jboxX, jboxY - 0.06, frontZ + 0.022],
            [jboxX, L.dadoH - 0.04, frontZ + 0.022]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 24, 8, { capEnds: true });
        const conduitMesh = makeMesh('security_conduit_pipe', conduitGeo, matBrightSteel);
        animGroup.add(conduitMesh);
        conduitGeo.dispose();

        const signPlate = markNamedPart(makeMesh('warning_sign_plate', makeRoundedBox(0.36, 0.36, 0.018, 0.005, 1, 2.5), matDarkSteel));
        signPlate.position.set(-0.34, L.dadoH + 0.96, frontZ + 0.009);
        animGroup.add(signPlate);

        mountSurfaceDecal('warning_sign_decal', signPlate, matSignDecal, [0.33, 0.33], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // --- 8. Modular Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.58, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_prison_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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