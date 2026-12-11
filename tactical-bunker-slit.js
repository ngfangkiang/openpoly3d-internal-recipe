// Asset: tactical_bunker_slit | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m reinforced concrete bunker wall with splayed firing embrasure & hinged blast shutter.
// Grid-locked 2.000m seamless tiling with front/back/top detail, canvas stencils, and night beacon.

export const meta = {
    id: 'tactical_bunker_slit',
    name: 'Tactical Bunker Slit',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'tactical_cover', 'tiling_wall'],
    sceneTags: ['bunker', 'tactical', 'military', 'fortification', 'concrete', 'wall', 'modular', 'shutter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_olive', options: ['concrete_olive', 'desert_fortress', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_wire_rack', options: ['parapet_cap', 'barbed_wire_rack', 'sensor_rail'] },
        hasTacticalGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Bunker Slit', values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 3.0, topTrimStyle: 'barbed_wire_rack', hasTacticalGear: true, openAmount: 0.45, nightMode: false } },
        compact_min: { label: 'Low Sealed Pillbox', values: { colorway: 'urban_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'parapet_cap', hasTacticalGear: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Desert Bastion', values: { colorway: 'desert_fortress', accentColor: '', wallHeight: 3.4, topTrimStyle: 'barbed_wire_rack', hasTacticalGear: true, openAmount: 0.9, nightMode: false } },
        night_or_state: { label: 'Night Alert Perimeter', values: { colorway: 'urban_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'sensor_rail', hasTacticalGear: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Desert Sensor Wall', values: { colorway: 'desert_fortress', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'sensor_rail', hasTacticalGear: false, openAmount: 0.75, nightMode: false } }
    },
    relatedAssets: ['tactical_blast_door_wall', 'fortified_sandbag_barricade', 'modular_bunker_corner_pier', 'perimeter_watchtower_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_olive', 'desert_fortress', 'urban_slate'], 'concrete_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['parapet_cap', 'barbed_wire_rack', 'sensor_rail'], 'barbed_wire_rack');
    const hasTacticalGear = options.hasTacticalGear !== undefined ? Boolean(options.hasTacticalGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTacticalGear, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        concrete_olive: {
            concrete: '#787E78',
            trim: '#545B55',
            steel: '#3A4148',
            brass: '#C99B49',
            canvas: '#6A654A',
            crate: '#4C5E44',
            beacon: '#FF9E2C'
        },
        desert_fortress: {
            concrete: '#B8A487',
            trim: '#87765E',
            steel: '#44464A',
            brass: '#D4A24C',
            canvas: '#9E8B67',
            crate: '#7A6847',
            beacon: '#FF9E2C'
        },
        urban_slate: {
            concrete: '#69717C',
            trim: '#464D57',
            steel: '#2E343D',
            brass: '#B89452',
            canvas: '#5A6068',
            crate: '#3F4B57',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.44,
        corniceH: 0.22,
        slitW: 1.14,
        slitH: 0.44,
        slitBotY: 1.16,
        slitTopY: 1.60,
        sidePierW: 0.43,
        shutterW: 1.18,
        shutterH: 0.47,
        shutterD: 0.055,
        shelfY: 1.06,
        shelfD: 0.28,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matCanvas = makeMat('mat_bunker_canvas', 'cloth_accent', {
        color: pal.canvas,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCrate = makeMat('mat_bunker_crate', 'secondary_trim', {
        color: pal.crate,
        roughness: 0.62,
        metalness: 0.14,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_bunker_sector', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(34, 38, 42, 0.84)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#D9A136';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 62, 18);
            ctx.lineTo(52 + i * 62, 18);
            ctx.lineTo(36 + i * 62, 42);
            ctx.lineTo(6 + i * 62, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8E4D8';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // FIRE', w * 0.5, h * 0.62, w - 56);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });

    const decalShutterMat = makeCanvasDecal('decal_shutter_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D49A2A';
        ctx.fillRect(16, h - 54, w - 32, 36);
        ctx.fillStyle = '#24282E';
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 50, h - 54);
            ctx.lineTo(48 + i * 50, h - 54);
            ctx.lineTo(34 + i * 50, h - 18);
            ctx.lineTo(10 + i * 50, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6E2D5';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLAST PORT 04', w * 0.5, h * 0.36, w - 64);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.18 });

    const decalRearMat = makeCanvasDecal('decal_rear_notice', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(38, 42, 48, 0.86)';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#C99B49';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EAE6DA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK SHUTTER', w * 0.5, h * 0.38, w - 52);
        ctx.fillStyle = '#D9A136';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BEFORE RELOAD', w * 0.5, h * 0.68, w - 52);
    }, { width: 384, height: 192, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_olive;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_canvas) matByName.mat_bunker_canvas.color.set(p.canvas);
        if (matByName.mat_bunker_crate) matByName.mat_bunker_crate.color.set(p.crate);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.28);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.55);
        }
    });

    // Primary reinforced concrete wall tiers (flatAxes: ['x'] for seamless 2.000m mating)
    const lowerWall = markNamedPart(makeMesh(
        'bunker_lower_wall',
        makeRoundedBox(L.wallW, L.slitBotY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    lowerWall.position.set(0, L.slitBotY * 0.5, 0);
    animGroup.add(lowerWall);

    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.dadoH, 0.055, 0.012, 2, L.smooth));
    const dadoFront = makeMesh('bunker_dado_front', dadoGeo, matTrim);
    dadoFront.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.020);
    const dadoBack = makeMesh('bunker_dado_back', dadoGeo, matTrim);
    dadoBack.position.set(0, L.dadoH * 0.5, -L.wallD * 0.5 - 0.020);
    animGroup.add(dadoFront, dadoBack);
    dadoGeo.dispose();

    const pierGeo = makeRoundedBox(L.sidePierW, L.slitH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.wallH - L.corniceH - L.dadoH - 0.06, L.wallD + 0.06, 0.014, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`bunker_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.slitBotY + L.slitH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(`bunker_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * 0.78, L.dadoH + (L.wallH - L.corniceH - L.dadoH - 0.06) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.slitTopY;
    const upperHeader = markNamedPart(makeMesh(
        'bunker_upper_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    upperHeader.position.set(0, L.slitTopY + headerH * 0.5, 0);
    animGroup.add(upperHeader);

    const cornice = markNamedPart(makeMesh(
        'bunker_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Secondary: armored embrasure sill, lintel, anti-ricochet splayed cheeks & tactical dividers
    const sillPlate = markNamedPart(makeMesh(
        'embrasure_sill_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.06, 0.056, L.wallD + 0.08, 0.010, 2, L.smooth)),
        matSteel
    ));
    sillPlate.position.set(0, L.slitBotY + 0.022, 0);
    animGroup.add(sillPlate);

    const lintelBeam = markNamedPart(makeMesh(
        'embrasure_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.16, 0.074, L.wallD + 0.09, 0.012, 2, L.smooth)),
        matSteel
    ));
    lintelBeam.position.set(0, L.slitTopY + 0.032, 0.006);
    animGroup.add(lintelBeam);

    const cheekPts = [[-0.04, -L.wallD * 0.52], [0.06, -L.wallD * 0.52], [0.015, L.wallD * 0.52], [-0.04, L.wallD * 0.52]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.slitH - 0.04, 0.008, { axis: 'y', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`embrasure_cheek_${tag}`, cheekGeo, matSteel);
        cheek.position.set(sgn * (L.slitW * 0.5 - 0.02), L.slitBotY + L.slitH * 0.5, 0);
        if (sgn > 0) cheek.rotation.y = Math.PI;
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.slitH - 0.04, 0.14, 0.008, 1, L.smooth));
    for (const [idx, dx] of [[-0.36], [0.36]].entries()) {
        const div = makeMesh(`embrasure_divider_${idx + 1}`, dividerGeo, matSteel);
        div.position.set(dx[0], L.slitBotY + L.slitH * 0.5, -0.02);
        animGroup.add(div);
    }
    dividerGeo.dispose();

    const ballisticGlass = makeMesh(
        'embrasure_vision_strip',
        makeRoundedBox(0.64, L.slitH * 0.34, 0.022, 0.004, 1, 2.4),
        matGlass,
        false
    );
    ballisticGlass.position.set(0, L.slitTopY - L.slitH * 0.24, -0.04);
    animGroup.add(ballisticGlass);

    // Hinged armored blast shutter (lid_pivot on upper front lintel, opens upward/outward via -X rotation)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.slitTopY + 0.022, L.wallD * 0.5 + 0.048], {
        role: 'blast_shutter',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-92, 0] },
        defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(lidPivot, 'shutter_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const shutterPlate = markNamedPart(makeMesh(
        'shutter_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.010, 2, L.smooth)),
        matSteel
    ));
    shutterPlate.position.set(0, -L.shutterH * 0.5, L.shutterD * 0.45);
    shutterOff.add(shutterPlate);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.shutterH - 0.05, 0.026, 0.006, 1, L.smooth));
    for (const [ri, rx] of [-0.46, 0, 0.46].entries()) {
        const rib = makeMesh(`shutter_rib_${ri + 1}`, ribGeo, matTrim);
        rib.position.set(rx, -L.shutterH * 0.5, L.shutterD + 0.004);
        shutterOff.add(rib);
    }
    ribGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.12, 8);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`shutter_hinge_${tag}`, hingeGeo, matBrass);
        knuckle.position.set(sgn * 0.44, 0, 0);
        shutterOff.add(knuckle);
    }
    hingeGeo.dispose();

    const shutterHandle = makeMesh(
        'shutter_handle',
        makeTaperedTube([[-0.14, 0, 0], [-0.14, 0, 0.048], [0.14, 0, 0.048], [0.14, 0, 0]], 0.014, 14, 8),
        matBrass
    );
    shutterHandle.position.set(0, -L.shutterH + 0.085, L.shutterD * 0.9);
    shutterOff.add(shutterHandle);

    // Interior rear firing shelf & diagonal steel support braces (back_34 detail)
    const rearShelf = markNamedPart(makeMesh(
        'rear_firing_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.12, 0.065, L.shelfD, 0.010, 2, L.smooth)),
        matSteel
    ));
    rearShelf.position.set(0, L.shelfY, -L.wallD * 0.5 - L.shelfD * 0.5 + 0.015);
    animGroup.add(rearShelf);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rear_shelf_brace_${tag}`,
            [sgn * 0.48, L.shelfY - 0.02, -L.wallD * 0.5 - L.shelfD + 0.06],
            [sgn * 0.48, L.shelfY - 0.34, -L.wallD * 0.5 + 0.02],
            0.024,
            matSteel,
            { embed: 0.018, parent: animGroup }
        );
    }

    // Subtle anti-tiling architectural relief blocks & anchor bolts (strictly inboard of |x| <= 0.88)
    const reliefSpecs = [
        [-0.56, 0.78, L.wallD * 0.5 + 0.012],
        [0.54, 0.72, L.wallD * 0.5 + 0.012],
        [-0.54, L.slitTopY + 0.42, -L.wallD * 0.5 - 0.012],
        [0.56, 0.68, -L.wallD * 0.5 - 0.012]
    ];
    const reliefGeo = makeRoundedBox(0.28, 0.14, 0.026, 0.008, 1, L.smooth);
    for (let i = 0; i < reliefSpecs.length; i++) {
        const blk = makeMesh(`bunker_relief_block_${i + 1}`, reliefGeo, matTrim);
        blk.position.set(reliefSpecs[i][0], reliefSpecs[i][1], reliefSpecs[i][2]);
        animGroup.add(blk);
    }
    reliefGeo.dispose();

    const rBolt = 0.020;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        for (const by of [L.slitBotY + 0.022, L.slitTopY + 0.032]) {
            const b = makeMesh(`embrasure_bolt_${sgn > 0 ? 'l' : 'r'}_${Math.round(by * 100)}`, boltGeo, matBrass);
            b.position.set(sgn * (L.slitW * 0.5 + 0.04), by, L.wallD * 0.5 + 0.048);
            animGroup.add(b);
        }
    }
    boltGeo.dispose();

    // Top trim structural variants (strictly inset inside |x| <= 0.94m for 2.000m grid lock)
    if (topTrimStyle === 'parapet_cap') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.18, L.wallD - 0.02, 0.016, 2, L.smooth));
        for (const sgn of [-1, 1]) {
            const merlon = makeMesh(`top_merlon_${sgn > 0 ? 'l' : 'r'}`, merlonGeo, matTrim);
            merlon.position.set(sgn * 0.52, L.wallH + 0.08, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else if (topTrimStyle === 'barbed_wire_rack') {
        const rCoil = 0.145;
        const coilGeo = new THREE.TorusGeometry(rCoil, 0.012, 6, 16);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postBase = [sgn * 0.72, L.wallH - 0.02, 0];
            makeStrutBetween(`wire_post_f_${tag}`, postBase, [sgn * 0.72, L.wallH + 0.34, 0.14], 0.020, matSteel, { embed: 0.02, parent: animGroup });
            makeStrutBetween(`wire_post_b_${tag}`, postBase, [sgn * 0.72, L.wallH + 0.34, -0.14], 0.020, matSteel, { embed: 0.02, parent: animGroup });
        }
        makeStrutBetween('wire_spine_bar', [-0.74, L.wallH + 0.24, 0], [0.74, L.wallH + 0.24, 0], 0.012, matSteel, { embed: 0.01, parent: animGroup });
        for (let i = 0; i < 6; i++) {
            const cx = -0.62 + i * 0.248;
            const coil = makeMesh(`razor_coil_${i + 1}`, coilGeo, matSteel);
            coil.position.set(cx, L.wallH + 0.22, 0);
            coil.rotation.set(0.18, 0.55 + (i % 2) * 0.3, 0.12);
            animGroup.add(coil);
        }
        coilGeo.dispose();
    } else if (topTrimStyle === 'sensor_rail') {
        const railBar = markNamedPart(makeMesh(
            'top_sensor_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.08, 0.14, 0.012, 2, L.smooth)),
            matSteel
        ));
        railBar.position.set(0, L.wallH + 0.14, 0);
        animGroup.add(railBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sensor_leg_${tag}`, [sgn * 0.58, L.wallH - 0.02, 0], [sgn * 0.58, L.wallH + 0.14, 0], 0.028, matSteel, { embed: 0.02, parent: animGroup });
            const pod = makeMesh(`sensor_beacon_pod_${tag}`, makeRoundedBox(0.14, 0.12, 0.16, 0.014, 2, L.smooth), matSteel);
            pod.position.set(sgn * 0.68, L.wallH + 0.22, 0);
            const lens = makeMesh(`sensor_beacon_lens_${tag}`, new THREE.SphereGeometry(0.038, 10, 8), matBeacon, false);
            lens.position.set(sgn * 0.68, L.wallH + 0.22, 0.072);
            animGroup.add(pod, lens);
        }
    }

    // Optional tactical gear: front sandbag berm, rear ammo crate, armored conduit & alert beacon
    if (hasTacticalGear) {
        const bagGeo = makeSmoothBlob(0.19, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.92, seed: 17 });
        const bagLayout = [
            [-0.56, 0.10, L.wallD * 0.5 + 0.14, 0.04],
            [-0.10, 0.10, L.wallD * 0.5 + 0.15, -0.05],
            [0.36, 0.10, L.wallD * 0.5 + 0.14, 0.03],
            [-0.34, 0.27, L.wallD * 0.5 + 0.13, -0.04],
            [0.14, 0.27, L.wallD * 0.5 + 0.13, 0.06]
        ];
        for (let i = 0; i < bagLayout.length; i++) {
            const bag = makeMesh(`tactical_sandbag_${i + 1}`, bagGeo, matCanvas);
            bag.position.set(bagLayout[i][0], bagLayout[i][1], bagLayout[i][2]);
            bag.rotation.set(0, bagLayout[i][3] + (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const ammoCrate = markNamedPart(makeMesh(
            'rear_ammo_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.22, 0.20, 0.014, 2, L.smooth)),
            matCrate
        ));
        ammoCrate.position.set(-0.34, L.shelfY + 0.135, -L.wallD * 0.5 - L.shelfD * 0.48);
        ammoCrate.rotation.y = 0.08;
        animGroup.add(ammoCrate);

        const crateClasp = makeMesh('rear_ammo_clasp', makeRoundedBox(0.06, 0.07, 0.03, 0.005, 1, L.smooth), matBrass);
        crateClasp.position.set(-0.34, L.shelfY + 0.15, -L.wallD * 0.5 - L.shelfD * 0.48 - 0.105);
        animGroup.add(crateClasp);

        const rPipe = 0.022;
        const conduit = makeMesh(
            'tactical_conduit_pipe',
            makeTaperedTube([[0.66, 0.40, L.wallD * 0.5 + 0.025], [0.66, L.slitTopY + 0.34, L.wallD * 0.5 + 0.025], [0.56, L.slitTopY + 0.42, L.wallD * 0.5 + 0.025]], rPipe, 12, 8),
            matSteel
        );
        animGroup.add(conduit);

        const beaconHousing = makeMesh(
            'tactical_beacon_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.10, 0.012, 2, L.smooth)),
            matSteel
        );
        beaconHousing.position.set(0.56, L.slitTopY + 0.46, L.wallD * 0.5 + 0.045);
        const rBeacon = 0.036;
        const beaconLens = makeMesh('tactical_beacon_lens', new THREE.SphereGeometry(rBeacon, 10, 8), matBeacon, false);
        beaconLens.position.set(0.56, L.slitTopY + 0.46, L.wallD * 0.5 + 0.092);
        animGroup.add(beaconHousing, beaconLens);
    }

    // Surface decals mounted cleanly on unobstructed outer/inner faces
    mountSurfaceDecal('stencil_sector_front', upperHeader, decalFrontMat, [0.76, 0.28], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.06],
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('stencil_shutter_hazard', shutterPlate, decalShutterMat, [0.74, 0.26], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: shutterOff
    });
    mountSurfaceDecal('stencil_rear_notice', lowerWall, decalRearMat, [0.52, 0.26], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0.34, 0.16],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Standard modular 2m snap sockets + functional tactical interior/wall sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0.22, L.shelfY + 0.034, -L.wallD * 0.5 - L.shelfD * 0.45], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [-0.56, L.slitTopY + 0.46, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical physics colliders (separate lower wall & upper header so projectiles can pass through the open slit)
    addAutoCollider([lowerWall, dadoFront, dadoBack], { name: 'col_bunker_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperHeader, cornice], { name: 'col_bunker_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shutterPlate, { name: 'col_blast_shutter', type: 'box', parentNode: shutterOff, layer: 'mechanism' });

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