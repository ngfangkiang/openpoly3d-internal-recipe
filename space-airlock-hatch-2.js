// Asset: space_airlock_hatch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular pressurized space airlock bulkhead with articulated swinging hatch, porthole, and status console.
export const meta = {
    id: 'space_airlock_hatch',
    name: 'Space Airlock Hatch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'pressurized_airlock'],
    sceneTags: ['scifi', 'space', 'airlock', 'hatch', 'door', 'bulkhead', 'modular', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_yellow', 'deep_void_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hatchStyle: { type: 'select', group: 'structure', default: 'wheel_lock', options: ['wheel_lock', 'reinforced_clamp', 'minimal_flush'] },
        hasStatusConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Wheel Airlock',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hatchStyle: 'wheel_lock', hasStatusConsole: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Flush Hatch',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hatchStyle: 'minimal_flush', hasStatusConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Industrial Clamp',
            values: { colorway: 'industrial_yellow', accentColor: '', wallHeight: 3.4, hatchStyle: 'reinforced_clamp', hasStatusConsole: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Pressurized Lock',
            values: { colorway: 'deep_void_slate', accentColor: '#00E5FF', wallHeight: 2.8, hatchStyle: 'wheel_lock', hasStatusConsole: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Deep Void Blast Door',
            values: { colorway: 'deep_void_slate', accentColor: '#FF9E2C', wallHeight: 3.2, hatchStyle: 'reinforced_clamp', hasStatusConsole: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['scifi_corridor_wall', 'scifi_cryo_pod', 'space_cargo_crate', 'orbital_sensor_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_yellow', 'deep_void_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hatchStyle = pick(options.hatchStyle, ['wheel_lock', 'reinforced_clamp', 'minimal_flush'], 'wheel_lock');
    const hasStatusConsole = options.hasStatusConsole !== undefined ? Boolean(options.hasStatusConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hatchStyle, hasStatusConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE3EC', trim: '#4B5564', steel: '#B4C0CC', rubber: '#262B32', hazard: '#E59A28', glow: '#00E5FF', glass: '#7EC8E8' },
        industrial_yellow: { hull: '#C6CED6', trim: '#3D444E', steel: '#9AA6B4', rubber: '#22262C', hazard: '#E8A825', glow: '#FF9E2C', glass: '#8FD3F4' },
        deep_void_slate: { hull: '#505A68', trim: '#2E3540', steel: '#8B98A8', rubber: '#1D2128', hazard: '#D96B27', glow: '#00E5FF', glass: '#68B4DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        hatchW: 1.12,
        hatchH: 2.04,
        sidePierW: 0.44,
        headerH: wallHeight - 0.24 - 2.04,
        sillH: 0.14,
        leafW: 1.02,
        leafH: 1.84,
        leafD: 0.088,
        recessD: 0.22,
        rPorthole: 0.19,
        rWheel: 0.21,
        rGauge: 0.056,
        rPipe: 0.022
    });

    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.50, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.18,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_airlock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_airlock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_airlock_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.12
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_airlock_placard', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E59A28';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E59A28';
        ctx.fillRect(24, 24, 18, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04', 60, h * 0.38, w - 90);
        ctx.fillStyle = '#7EC8E8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('PRESSURIZED // SEAL CHECK', 60, h * 0.72, w - 90);
    }, { width: 512, height: 160, roughness: 0.38, metalness: 0.08, transparent: false });

    const matHazardDecal = makeCanvasDecal('mat_airlock_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A825';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, roughness: 0.56, metalness: 0.05, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_airlock_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#121820';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E8094';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            ctx.strokeStyle = i >= 8 ? '#FF5252' : '#7EC8E8';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#DCE3EC';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9BB0C4';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('101 kPa', cx, cy + r * 0.58, r * 1.2);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_steel) matByName.mat_airlock_steel.color.set(p.steel);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_glass) matByName.mat_airlock_glass.color.set(p.glass);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.35);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.6);
        }
    });

    // Primary 2m modular bulkhead piers (flat x = +-1.000m mating faces)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.5);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.hatchH + 0.06, L.wallD + 0.044, 0.012, 1, 2.5));
    const backRibGeo = makeRoundedBox(0.08, pierH - L.dadoH - 0.16, 0.036, 0.008, 1, 2.5);

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const frameRib = makeMesh(`bulkhead_jamb_rib_${tag}`, ribGeo, matTrim);
        frameRib.position.set(sgn * (L.hatchW * 0.5 + 0.055), (L.hatchH + 0.06) * 0.5, 0);
        animGroup.add(frameRib);

        // Front accent vertical light strip tucked beside jamb rib
        const strip = makeMesh(`jamb_light_strip_${tag}`, makeRoundedBox(0.018, 0.52, 0.014, 0.004, 1, 2.4), matGlow, false);
        strip.position.set(sgn * (L.hatchW * 0.5 + 0.145), 1.48, L.wallD * 0.5 + 0.006);
        animGroup.add(strip);

        // Back-3/4 bulkhead structural stiffener & conduit rail
        const backRib = makeMesh(`bulkhead_back_stiffener_${tag}`, backRibGeo, matTrim);
        backRib.position.set(px, L.dadoH + (pierH - L.dadoH - 0.16) * 0.5, -L.wallD * 0.5 - 0.016);
        animGroup.add(backRib);

        const backPipe = makeStrutBetween(`back_conduit_${tag}`, [px + sgn * 0.10, L.dadoH - 0.04, -L.wallD * 0.5 - 0.028], [px + sgn * 0.10, pierH + 0.04, -L.wallD * 0.5 - 0.028], L.rPipe * 0.85, matSteel, { parent: animGroup });
        backPipe.castShadow = true;
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    ribGeo.dispose();
    backRibGeo.dispose();

    // Header bulkhead, coaming threshold sill, and cornice crown
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.hatchW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.hatchH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    mountSurfaceDecal('decal_airlock_placard', headerMesh, matSignDecal, [0.76, 0.24], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0]
    });

    const sillMesh = markNamedPart(makeMesh('airlock_coaming_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW - 0.004, L.sillH, L.wallD + 0.048, 0.012, 1, 2.5)), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    mountSurfaceDecal('decal_sill_chevron', sillMesh, matHazardDecal, [0.96, 0.095], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0]
    });

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down detail: roof duct boxes and armored pressure pipe
    const topDuctGeo = makeRoundedBox(0.46, 0.048, 0.24, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const duct = makeMesh(`roof_vent_duct_${tag}`, topDuctGeo, matSteel);
        duct.position.set(sgn * 0.56, L.wallH + 0.016, 0);
        animGroup.add(duct);
    }
    topDuctGeo.dispose();

    makeStrutBetween('roof_pressure_pipe', [-0.94, L.wallH + 0.022, -0.10], [0.94, L.wallH + 0.022, -0.10], L.rPipe, matSteel, { parent: animGroup });

    // Back-3/4 header emergency override box and pressure release louver
    const backBox = makeMesh('back_override_box', makeRoundedBox(0.38, 0.22, 0.06, 0.010, 1, 2.5), matTrim);
    backBox.position.set(0, L.hatchH + L.headerH * 0.5, -L.wallD * 0.5 - 0.024);
    animGroup.add(backBox);

    const backLed = makeMesh('back_override_led', makeRoundedBox(0.24, 0.026, 0.018, 0.004, 1, 2.4), matGlow, false);
    backLed.position.set(0, L.hatchH + L.headerH * 0.5 + 0.04, -L.wallD * 0.5 - 0.056);
    animGroup.add(backLed);

    // Recessed pressurized vestibule alcove (guarantees real hollow depth behind swinging hatch)
    const openingH = L.hatchH - L.sillH;
    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.hatchW - 0.016, openingH, 0.26, 0.065, L.recessD, 0.010), matTrim));
    vestibule.position.set(0, L.sillH + openingH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Corner chamfer gussets inside doorway corners for unmistakable sci-fi octagon frame
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.16, 0], [0, 0.16]], L.wallD + 0.02, 0.008, { axis: 'z', cornerRadius: 0.008 });
    const gussetSpecs = [
        ['tl', -L.hatchW * 0.5 + 0.01, L.hatchH - 0.01, -Math.PI * 0.5],
        ['tr', L.hatchW * 0.5 - 0.01, L.hatchH - 0.01, Math.PI],
        ['bl', -L.hatchW * 0.5 + 0.01, L.sillH + 0.01, 0],
        ['br', L.hatchW * 0.5 - 0.01, L.sillH + 0.01, Math.PI * 0.5]
    ];
    for (const [gtag, gx, gy, grot] of gussetSpecs) {
        const gMesh = makeMesh(`frame_gusset_${gtag}`, gussetGeo, matHazard);
        gMesh.position.set(gx, gy, 0);
        gMesh.rotation.z = grot;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    // Articulated airlock hatch pivot (zeroed rest pose; openAmount sunk into offset group)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hatchW * 0.5 + 0.045, L.sillH, L.wallD * 0.5 - 0.015], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    // Heavy mechanical knuckle hinges bridging jamb and hatch leaf
    const knuckleGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.16, 10);
    const armGeo = makeRoundedBox(0.11, 0.08, 0.036, 0.008, 1, 2.5);
    for (const [htag, hy] of [['bot', 0.34], ['top', L.leafH - 0.34]]) {
        const pin = makeMesh(`hatch_hinge_pin_${htag}`, knuckleGeo, matSteel);
        pin.position.set(0, hy, 0.02);
        doorOff.add(pin);
        const strap = makeMesh(`hatch_hinge_arm_${htag}`, armGeo, matSteel);
        strap.position.set(0.055, hy, 0.032);
        doorOff.add(strap);
    }
    knuckleGeo.dispose();
    armGeo.dispose();

    // Sculpted chamfered octagonal airlock hatch leaf
    const cCut = 0.14;
    const hatchPts = [
        [cCut, 0], [L.leafW - cCut, 0], [L.leafW, cCut],
        [L.leafW, L.leafH - cCut], [L.leafW - cCut, L.leafH],
        [cCut, L.leafH], [0, L.leafH - cCut], [0, cCut]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchPts, L.leafD, 0.014, { axis: 'z', cornerRadius: 0.016 }));
    const hatchLeaf = markNamedPart(makeMesh('airlock_hatch_leaf', leafGeo, matHull));
    hatchLeaf.position.set(0.005, 0.02, 0);
    doorOff.add(hatchLeaf);
    leafGeo.dispose();

    // Perimeter rubber pressure seal gasket seated around hatch edge
    const sealTopBotGeo = makeRoundedBox(L.leafW - cCut * 2.1, 0.032, L.leafD + 0.012, 0.008, 1, 2.4);
    for (const [stag, sy] of [['bot', 0.022], ['top', L.leafH + 0.018]]) {
        const sMesh = makeMesh(`hatch_seal_${stag}`, sealTopBotGeo, matRubber);
        sMesh.position.set(L.leafW * 0.5 + 0.005, sy, -0.004);
        doorOff.add(sMesh);
    }
    sealTopBotGeo.dispose();

    const sealSideGeo = makeRoundedBox(0.032, L.leafH - cCut * 2.1, L.leafD + 0.012, 0.008, 1, 2.4);
    for (const [stag, sx] of [['l', 0.008], ['r', L.leafW + 0.002]]) {
        const sMesh = makeMesh(`hatch_seal_${stag}`, sealSideGeo, matRubber);
        sMesh.position.set(sx, L.leafH * 0.5 + 0.02, -0.004);
        doorOff.add(sMesh);
    }
    sealSideGeo.dispose();

    // Recessed inner armor plate on front & back of hatch leaf
    const innerPlateGeo = makeRecessedPanel(L.leafW * 0.72, L.leafH * 0.74, 0.034, 0.055, 0.020, 0.006);
    const frontRecess = makeMesh('hatch_inner_bay_front', innerPlateGeo, matTrim);
    frontRecess.position.set(L.leafW * 0.5 + 0.005, L.leafH * 0.5 + 0.02, L.leafD * 0.5 + 0.004);
    doorOff.add(frontRecess);
    const backRecess = makeMesh('hatch_inner_bay_back', innerPlateGeo, matTrim);
    backRecess.position.set(L.leafW * 0.5 + 0.005, L.leafH * 0.5 + 0.02, -L.leafD * 0.5 - 0.004);
    backRecess.rotation.y = Math.PI;
    doorOff.add(backRecess);
    innerPlateGeo.dispose();

    // Reinforced circular viewport porthole in upper half of hatch
    const portX = L.leafW * 0.5 + 0.005;
    const portY = L.leafH * 0.72 + 0.02;
    const bezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.032, 10, 20);
    const frontBezel = markNamedPart(makeMesh('hatch_porthole_bezel_front', bezelGeo, matSteel));
    frontBezel.position.set(portX, portY, L.leafD * 0.5 + 0.016);
    doorOff.add(frontBezel);
    const backBezel = makeMesh('hatch_porthole_bezel_back', bezelGeo, matSteel);
    backBezel.position.set(portX, portY, -L.leafD * 0.5 - 0.016);
    doorOff.add(backBezel);
    bezelGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rPorthole - 0.012, L.rPorthole - 0.012, L.leafD + 0.016, 18);
    glassGeo.rotateX(Math.PI * 0.5);
    const portGlass = markNamedPart(makeMesh('hatch_porthole_glass', glassGeo, matGlass, false));
    portGlass.position.set(portX, portY, 0);
    doorOff.add(portGlass);
    glassGeo.dispose();

    // Chunky porthole flange bolts
    const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let bi = 0; bi < 6; bi++) {
        const ang = (bi / 6) * Math.PI * 2;
        const bolt = makeMesh(`porthole_bolt_${bi + 1}`, boltGeo, matTrim);
        bolt.position.set(portX + Math.cos(ang) * (L.rPorthole + 0.002), portY + Math.sin(ang) * (L.rPorthole + 0.002), L.leafD * 0.5 + 0.038);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Structural knob: hatchStyle ('wheel_lock' | 'reinforced_clamp' | 'minimal_flush')
    const mechX = L.leafW * 0.5 + 0.005;
    const mechY = L.leafH * 0.36 + 0.02;
    if (hatchStyle === 'wheel_lock') {
        const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOff, [mechX, mechY, L.leafD * 0.5 + 0.055], {
            role: 'hatch_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
        }));
        const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_spin_offset', { rot: [0, 0, openAmount * Math.PI * 1.25] });

        const wheelRim = markNamedPart(makeMesh('hatch_wheel_rim', new THREE.TorusGeometry(L.rWheel, 0.022, 8, 20), matHazard));
        wheelOff.add(wheelRim);

        const wheelHubGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.075, 10);
        wheelHubGeo.rotateX(Math.PI * 0.5);
        const wheelHub = makeMesh('hatch_wheel_hub', wheelHubGeo, matSteel);
        wheelHub.position.set(0, 0, -0.02);
        wheelOff.add(wheelHub);
        wheelHubGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.026, 0.024, 0.006, 1, 2.5);
        for (let si = 0; si < 2; si++) {
            const spoke = makeMesh(`hatch_wheel_spoke_${si + 1}`, spokeGeo, matSteel);
            spoke.rotation.z = si * Math.PI * 0.5;
            wheelOff.add(spoke);
        }
        spokeGeo.dispose();

        // Radial dog-latch bars anchored to door face
        const dogGeo = makeRoundedBox(0.28, 0.044, 0.032, 0.008, 1, 2.5);
        for (const [dtag, dx] of [['l', -0.28], ['r', 0.28]]) {
            const dog = makeMesh(`hatch_dog_latch_${dtag}`, dogGeo, matSteel);
            dog.position.set(mechX + dx, mechY, L.leafD * 0.5 + 0.022);
            doorOff.add(dog);
        }
        dogGeo.dispose();
    } else if (hatchStyle === 'reinforced_clamp') {
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.84, 0.11, 0.054, 0.012, 1, 2.5));
        for (const [ctag, cy] of [['bot', 0.42], ['mid', 0.94]]) {
            const bar = makeMesh(`hatch_blast_bar_${ctag}`, barGeo, matHazard);
            bar.position.set(mechX, cy, L.leafD * 0.5 + 0.026);
            doorOff.add(bar);
        }
        barGeo.dispose();

        const clampBlockGeo = makeRoundedBox(0.14, 0.18, 0.072, 0.012, 1, 2.5);
        for (const [btag, bx] of [['l', 0.16], ['r', L.leafW - 0.15]]) {
            const blk = makeMesh(`hatch_clamp_block_${btag}`, clampBlockGeo, matSteel);
            blk.position.set(bx, 0.68, L.leafD * 0.5 + 0.032);
            doorOff.add(blk);
        }
        clampBlockGeo.dispose();

        const lever = makeMesh('hatch_clamp_lever', makeRoundedBox(0.22, 0.042, 0.042, 0.010, 1, 2.5), matSteel);
        lever.position.set(L.leafW - 0.22, 0.94, L.leafD * 0.5 + 0.068);
        doorOff.add(lever);
    } else {
        const grabBar = makeMesh('hatch_flush_handle', makeRoundedBox(0.036, 0.26, 0.048, 0.008, 1, 2.5), matSteel);
        grabBar.position.set(L.leafW - 0.14, 0.92, L.leafD * 0.5 + 0.028);
        doorOff.add(grabBar);

        const keySlot = makeMesh('hatch_keycard_slot', makeRoundedBox(0.06, 0.12, 0.022, 0.006, 1, 2.4), matGlow, false);
        keySlot.position.set(L.leafW - 0.14, 1.18, L.leafD * 0.5 + 0.016);
        doorOff.add(keySlot);
    }

    // Optional wall-mounted pressure control console, gauge, and overhead warning beacon
    if (hasStatusConsole) {
        const conX = L.wallW * 0.5 - L.sidePierW * 0.5;
        const conY = 1.26;
        const conZ = L.wallD * 0.5 + 0.045;

        const consoleBody = markNamedPart(makeMesh('status_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.36, 0.095, 0.014, 1, 2.5)), matTrim));
        consoleBody.position.set(conX, conY, conZ);
        animGroup.add(consoleBody);

        const screenBar = makeMesh('status_console_screen', makeRoundedBox(0.16, 0.11, 0.016, 0.004, 1, 2.4), matGlow, false);
        screenBar.position.set(conX, conY + 0.08, conZ + 0.048);
        animGroup.add(screenBar);

        // Circular analog pressure gauge below screen
        const gaugeGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge, 0.026, 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeMesh = markNamedPart(makeMesh('status_pressure_gauge', gaugeGeo, matSteel));
        gaugeMesh.position.set(conX, conY - 0.075, conZ + 0.048);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        mountSurfaceDecal('decal_pressure_gauge', gaugeMesh, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Armored conduit pipe linking console to cornice
        makeStrutBetween('console_conduit_pipe', [conX + 0.06, conY + 0.16, L.wallD * 0.5 + 0.024], [conX + 0.06, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.024], L.rPipe * 0.8, matSteel, { parent: animGroup });

        // Overhead airlock status beacon bar on front cornice
        const beaconBase = makeMesh('airlock_beacon_housing', makeRoundedBox(0.32, 0.07, 0.07, 0.010, 1, 2.5), matTrim);
        beaconBase.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.056);
        animGroup.add(beaconBase);

        const beaconLens = makeMesh('airlock_beacon_lens', makeRoundedBox(0.24, 0.036, 0.028, 0.008, 1, 2.4), matGlow, false);
        beaconLens.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.094);
        animGroup.add(beaconLens);
    }

    // Standard 2m modular sockets + role-specific wall/roof sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.78, 1.52, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    // Analytical colliders: piers + header + articulated hatch leaf (passable when open)
    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hatchLeaf, { name: 'col_hatch_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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