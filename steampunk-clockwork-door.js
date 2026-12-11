// Asset: steampunk_clockwork_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular steampunk vault doorway with hinged clockwork leaf, rotating valve wheel, steam pipes & gas sconces.
export const meta = {
    id: 'steampunk_clockwork_door',
    name: 'Steampunk Clockwork Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['steampunk', 'door', 'vault', 'clockwork', 'brass', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'oxidized_copper', 'soot_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSteamPipes: { type: 'boolean', group: 'structure', default: true },
        hasGasLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Victorian Brass Vault', values: { colorway: 'victorian_brass', accentColor: '', wallHeight: 3.0, hasSteamPipes: true, hasGasLanterns: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Iron Bulkhead', values: { colorway: 'soot_iron', accentColor: '', wallHeight: 2.6, hasSteamPipes: false, hasGasLanterns: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Open Clockwork Gate', values: { colorway: 'victorian_brass', accentColor: '', wallHeight: 3.4, hasSteamPipes: true, hasGasLanterns: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Night Boiler Watch', values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', wallHeight: 3.0, hasSteamPipes: true, hasGasLanterns: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Aether Copper Portal', values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', wallHeight: 3.2, hasSteamPipes: false, hasGasLanterns: true, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['steampunk_boiler_wall', 'steampunk_pressure_console', 'steampunk_brass_lantern', 'steampunk_gear_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'oxidized_copper', 'soot_iron'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSteamPipes = options.hasSteamPipes !== undefined ? Boolean(options.hasSteamPipes) : true;
    const hasGasLanterns = options.hasGasLanterns !== undefined ? Boolean(options.hasGasLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSteamPipes, hasGasLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_brass: { stone: '#5A5E66', iron: '#363C45', wood: '#6E4526', brass: '#D4A24C', copper: '#B86B43', glass: '#8FD3F4', glow: '#FF9E2C', valve: '#B83A3A' },
        oxidized_copper: { stone: '#526260', iron: '#323B40', wood: '#5A3E2B', brass: '#C8A458', copper: '#4F8A7C', glass: '#7CE0E8', glow: '#FFAE42', valve: '#C44536' },
        soot_iron: { stone: '#4A4E57', iron: '#2A2F38', wood: '#4D3322', brass: '#B68A44', copper: '#8E583A', glass: '#9BC4D8', glow: '#FF8C24', valve: '#9E3232' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.46,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.02,
        leafThick: 0.076,
        rPorthole: 0.19,
        rWheel: 0.14,
        rPipe: 0.036,
        rGauge: 0.088,
        hasSteamPipes,
        hasGasLanterns
    });

    const matStone = makeMat('mat_sp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_sp_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.85,
        aoYRange: [0, L.wallH], microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_sp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_sp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCopper = makeMat('mat_sp_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matValve = makeMat('mat_sp_valve', 'cloth_accent', {
        color: pal.valve, roughness: 0.44, metalness: 0.18
    });
    const matGlass = makeMat('mat_sp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plateDecalMat = makeCanvasDecal('decal_foundry_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#8F6B2E';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F2D184';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR IV · BOILER VAULT', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.45, transparent: false });

    const gaugeDecalMat = makeCanvasDecal('decal_pressure_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#F5ECD8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2F23';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2C241E';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#3B2F23';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + r * 0.44, r * 0.9);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_stone) matByName.mat_sp_stone.color.set(p.stone);
        if (matByName.mat_sp_iron) matByName.mat_sp_iron.color.set(p.iron);
        if (matByName.mat_sp_wood) matByName.mat_sp_wood.color.set(p.wood);
        if (matByName.mat_sp_brass) matByName.mat_sp_brass.color.set(p.brass);
        if (matByName.mat_sp_copper) matByName.mat_sp_copper.color.set(p.copper);
        if (matByName.mat_sp_valve) matByName.mat_sp_valve.color.set(p.valve);
        if (matByName.mat_sp_glass) matByName.mat_sp_glass.color.set(p.glass);
        if (matByName.mat_sp_glow) {
            matByName.mat_sp_glow.color.set(g);
            setDayEmissive(matByName.mat_sp_glow, g, 0.35);
            setNightEmissive(matByName.mat_sp_glow, g, 1.55);
        }
    });

    // --- Primary 2.0m Grid-Locked Wall Structure ---
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.014, 2, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.10, L.wallD + 0.056, 0.014, 2, 2.5));
    const rearPanelGeo = makeRoundedBox(sidePierW - 0.10, pierH - L.dadoH - 0.36, 0.028, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matIron);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matIron));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        const brassBand = makeMesh(`pilaster_collar_${tag}`, makeRoundedBox(0.15, 0.08, L.wallD + 0.074, 0.010, 1, 2.5), matBrass);
        brassBand.position.set(sgn * (L.doorW * 0.5 + 0.065), L.doorH + 0.05, 0);
        animGroup.add(brassBand);

        const rearPanel = makeMesh(`wall_rear_plate_${tag}`, rearPanelGeo, matIron);
        rearPanel.position.set(px, L.dadoH + (pierH - L.dadoH) * 0.5, -L.wallD * 0.5 - 0.010);
        animGroup.add(rearPanel);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    rearPanelGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matIron));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceCap = makeMesh('wall_cornice_brass_trim', makeRoundedBox(L.wallW - 0.012, 0.044, L.wallD + 0.104, 0.008, 1, 2.5), matBrass);
    corniceCap.position.set(0, L.wallH - L.corniceH + 0.022, 0);
    animGroup.add(corniceCap);

    // Top-down mechanical roof ribs on cornice
    const ribGeo = makeRoundedBox(0.11, 0.048, L.wallD + 0.02, 0.010, 1, 2.5);
    for (const [ri, rx] of [-0.76, -0.26, 0.26, 0.76].entries()) {
        const rib = makeMesh(`cornice_top_rib_${ri + 1}`, ribGeo, matBrass);
        rib.position.set(rx, L.wallH + 0.018, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Steampunk lintel arch & cog keystone (front + rear)
    const lintelPts = [[-0.64, -0.05], [-0.54, 0.11], [0.54, 0.11], [0.64, -0.05]];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.wallD + 0.072, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const lintel = markNamedPart(makeMesh('door_arch_lintel', lintelGeo, matBrass));
    lintel.position.set(0, L.doorH + 0.04, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const cogPts = makeCogPoints(10, 0.135, 0.098, 0.45);
    const cogKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.004 }));
    for (const [ci, zSgn] of [1, -1].entries()) {
        const kCog = makeMesh(`header_keystone_cog_${ci + 1}`, cogKeyGeo, matCopper);
        kCog.position.set(0, L.doorH + 0.15, zSgn * (L.wallD * 0.5 + 0.022));
        animGroup.add(kCog);
    }
    cogKeyGeo.dispose();

    if (headerH >= 0.48) {
        mountSurfaceDecal('decal_foundry_plate_mesh', headerMesh, plateDecalMat, [0.76, 0.17], {
            face: '+z', surfaceOffset: 0.005, offsetUV: [0, Math.min(0.14, headerH * 0.18)]
        });
    }

    // Rear structural conduit bar for back_34 richness
    const rearBar = makeMesh('rear_structural_bar', makeRoundedBox(L.doorW + 0.24, 0.075, 0.042, 0.010, 1, 2.5), matBrass);
    rearBar.position.set(0, L.doorH + 0.08, -L.wallD * 0.5 - 0.018);
    animGroup.add(rearBar);

    // --- Recessed Vestibule Alcove (Anti-Blind-Door Compliance) ---
    const vestibule = markNamedPart(makeMesh('door_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.06, 0.20, 0.010), matIron));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // --- Articulated Clockwork Door Leaf (`door_l_pivot`) ---
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.042], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - 0.04;
    const doorLeaf = markNamedPart(makeMesh('door_leaf_wood', makeRoundedBox(leafW, leafH, L.leafThick, 0.014, 2, 2.5), matWood));
    doorLeaf.position.set(leafW * 0.5, L.doorH * 0.5, 0);
    doorOff.add(doorLeaf);

    // Perimeter brass & iron framing rails on door leaf
    const vRailGeo = makeRoundedBox(0.085, leafH - 0.02, L.leafThick + 0.018, 0.010, 1, 2.5);
    for (const [ri, rx] of [0.052, leafW - 0.052].entries()) {
        const rail = makeMesh(`door_stile_${ri + 1}`, vRailGeo, matIron);
        rail.position.set(rx, L.doorH * 0.5, 0);
        doorOff.add(rail);
    }
    vRailGeo.dispose();

    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.04, 0.086, L.leafThick + 0.022, 0.010, 1, 2.6));
    for (const [hi, hy] of [0.16, 0.96, leafH - 0.14].entries()) {
        const hRail = makeMesh(`door_cross_rail_${hi + 1}`, hRailGeo, matBrass);
        hRail.position.set(leafW * 0.5, hy, 0);
        doorOff.add(hRail);
    }
    hRailGeo.dispose();

    // Heavy strap hinges + knuckle barrels aligned on hinge axis (x = 0)
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.42, 0.076, L.leafThick + 0.032, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.13, 10);
    for (const [si, sy] of [0.44, 1.56].entries()) {
        const strap = makeMesh(`door_hinge_strap_${si + 1}`, strapGeo, matBrass);
        strap.position.set(leafW * 0.21, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si + 1}`, knuckleGeo, matCopper);
        knuckle.position.set(0, sy, 0.022);
        doorOff.add(knuckle);
    }
    strapGeo.dispose();
    knuckleGeo.dispose();

    // Porthole viewport on upper leaf (front & rear bezels + glass + localized warm glow)
    const portX = leafW * 0.5;
    const portY = 1.44;
    const portBezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.032, 10, 20);
    for (const [pi, zSgn] of [1, -1].entries()) {
        const bezel = makeMesh(`door_porthole_bezel_${pi + 1}`, portBezelGeo, matBrass);
        bezel.position.set(portX, portY, zSgn * (L.leafThick * 0.5 + 0.012));
        doorOff.add(bezel);
    }
    portBezelGeo.dispose();

    const portGlassGeo = new THREE.CylinderGeometry(L.rPorthole - 0.014, L.rPorthole - 0.014, 0.022, 18);
    portGlassGeo.rotateX(Math.PI * 0.5);
    const portGlass = makeMesh('door_porthole_glass', portGlassGeo, matGlass, false);
    portGlass.position.set(portX, portY, L.leafThick * 0.5 + 0.014);
    doorOff.add(portGlass);

    const portGlowGeo = new THREE.CylinderGeometry(L.rPorthole - 0.028, L.rPorthole - 0.028, 0.016, 16);
    portGlowGeo.rotateX(Math.PI * 0.5);
    const portGlow = makeMesh('door_porthole_glow', portGlowGeo, matGlow, false);
    portGlow.position.set(portX, portY, L.leafThick * 0.5 - 0.002);
    doorOff.add(portGlow);

    // Intermeshing clockwork gears on lower-left leaf face
    const mainGearPts = makeCogPoints(12, 0.145, 0.108, 0.44);
    const mainGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainGearPts, 0.028, 0.005, { axis: 'z', cornerRadius: 0.003 }));
    const mainGear = markNamedPart(makeMesh('door_clockwork_gear_main', mainGearGeo, matBrass));
    mainGear.position.set(leafW * 0.34, 0.62, L.leafThick * 0.5 + 0.018);
    doorOff.add(mainGear);
    mainGearGeo.dispose();

    const pinionPts = makeCogPoints(8, 0.088, 0.062, 0.44);
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinionPts, 0.032, 0.004, { axis: 'z', cornerRadius: 0.003 }));
    const pinionGear = makeMesh('door_clockwork_gear_pinion', pinionGeo, matCopper);
    pinionGear.position.set(leafW * 0.53, 0.72, L.leafThick * 0.5 + 0.020);
    pinionGear.rotation.z = 0.24;
    doorOff.add(pinionGear);
    pinionGeo.dispose();

    // Articulated Vault Handwheel (`wheel_lock_pivot`)
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_lock_pivot', doorOff, [leafW * 0.74, 0.96, L.leafThick * 0.5 + 0.048], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const wheelHubGeo = new THREE.CylinderGeometry(0.036, 0.044, 0.072, 12);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = makeMesh('door_wheel_hub', wheelHubGeo, matCopper);
    wheelHub.position.set(0, 0, -0.024);
    wheelPivot.add(wheelHub);

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018, 10, 20);
    const wheelRim = makeMesh('door_wheel_rim', wheelRimGeo, matBrass);
    wheelPivot.add(wheelRim);
    wheelRimGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(`door_wheel_spoke_${s + 1}`, [0, 0, 0], [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0], 0.012, matBrass, { embed: 0.012, radialSeg: 8, parent: wheelPivot });
    }

    // Chunky 1.5x domed brass rivets across door stiles & rails
    const rivetGeo = new THREE.SphereGeometry(0.015, 8, 6);
    const rivetCoords = [
        [0.055, 0.28], [0.055, 0.68], [0.055, 1.26], [0.055, 1.72],
        [leafW - 0.055, 0.28], [leafW - 0.055, 0.68], [leafW - 0.055, 1.26], [leafW - 0.055, 1.72]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`door_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], L.leafThick * 0.5 + 0.010);
        doorOff.add(rv);
    }
    rivetGeo.dispose();

    // --- Structure Knob 1: Copper Steam Pipes & Pressure Gauge ---
    if (L.hasSteamPipes) {
        const pipeTopY = L.wallH - L.corniceH - 0.14;
        const collarGeo = new THREE.CylinderGeometry(L.rPipe * 1.48, L.rPipe * 1.48, 0.044, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.85;
            const pz = L.wallD * 0.5 + 0.046;
            const pts = [
                [px, 0.02, pz],
                [px, pipeTopY - 0.18, pz],
                [px, pipeTopY, pz],
                [px - sgn * 0.14, pipeTopY, pz],
                [px - sgn * 0.14, pipeTopY, pz - 0.09]
            ];
            const pipeMesh = markNamedPart(makeMesh(`steam_pipe_${tag}`, makeTaperedTube(pts, L.rPipe, 18, 10), matCopper));
            animGroup.add(pipeMesh);

            for (const [ci, cy] of [0.56, 1.46, pipeTopY - 0.24].entries()) {
                const collar = makeMesh(`pipe_collar_${tag}_${ci + 1}`, collarGeo, matBrass);
                collar.position.set(px, cy, pz);
                animGroup.add(collar);
            }
        }
        collarGeo.dispose();

        // Circular brass pressure gauge on right pier (+X is character left, -X is viewer-left)
        const gaugeX = 0.85;
        const gaugeY = 1.24;
        const gaugeZ = L.wallD * 0.5 + 0.088;
        const gaugeBodyGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge * 1.04, 0.046, 18);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', gaugeBodyGeo, matBrass));
        gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
        animGroup.add(gaugeBody);

        const gaugeStem = makeMesh('pressure_gauge_stem', makeRoundedBox(0.044, 0.044, 0.072, 0.008, 1, 2.4), matCopper);
        gaugeStem.position.set(gaugeX, gaugeY, gaugeZ - 0.036);
        animGroup.add(gaugeStem);

        mountSurfaceDecal('pressure_gauge_dial', gaugeBody, gaugeDecalMat, [L.rGauge * 1.66, L.rGauge * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Red steam shutoff valve on opposite pier
        const valveRimGeo = new THREE.TorusGeometry(0.068, 0.013, 8, 16);
        const valveRim = makeMesh('steam_shutoff_valve', valveRimGeo, matValve);
        valveRim.position.set(-0.85, 1.24, L.wallD * 0.5 + 0.105);
        animGroup.add(valveRim);
        valveRimGeo.dispose();

        makeStrutBetween('steam_valve_stem', [-0.85, 1.24, L.wallD * 0.5 + 0.046], [-0.85, 1.24, L.wallD * 0.5 + 0.105], 0.014, matBrass, { embed: 0.012, radialSeg: 8, parent: animGroup });
    }

    // --- Structure Knob 2: Twin Brass Gas-Lamp Sconces ---
    if (L.hasGasLanterns) {
        const capGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.065, 0.032], [0.024, 0.075], [0, 0.095]], 12);
        const baseGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.062, 0.032], [0.056, 0.052], [0, 0.052]], 12);
        const globeGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.13, 12);
        const mantleGeo = new THREE.SphereGeometry(0.028, 10, 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.72;
            const ly = 1.84;
            const lz = L.wallD * 0.5 + 0.14;

            const plate = makeMesh(`lantern_wall_plate_${tag}`, makeRoundedBox(0.08, 0.16, 0.032, 0.008, 1, 2.5), matBrass);
            plate.position.set(lx, ly - 0.04, L.wallD * 0.5 + 0.012);
            animGroup.add(plate);

            makeStrutBetween(`lantern_arm_${tag}`, [lx, ly - 0.04, L.wallD * 0.5 + 0.018], [lx, ly - 0.08, lz], 0.014, matBrass, { embed: 0.014, radialSeg: 8, parent: animGroup });

            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            lBase.position.set(lx, ly - 0.105, lz);
            animGroup.add(lBase);

            const lGlobe = makeMesh(`lantern_glass_${tag}`, globeGeo, matGlass, false);
            lGlobe.position.set(lx, ly + 0.012, lz);
            animGroup.add(lGlobe);

            const lMantle = makeMesh(`lantern_mantle_${tag}`, mantleGeo, matGlow, false);
            lMantle.position.set(lx, ly + 0.012, lz);
            animGroup.add(lMantle);

            const lCap = makeMesh(`lantern_cap_${tag}`, capGeo, matCopper);
            lCap.position.set(lx, ly + 0.075, lz);
            animGroup.add(lCap);
        }
        capGeo.dispose();
        baseGeo.dispose();
        globeGeo.dispose();
        mantleGeo.dispose();
    }

    // --- Modular Snap Sockets & Analytical Physics Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_steampunk_door_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}