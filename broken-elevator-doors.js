// Asset: broken_elevator_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked

export const meta = {
    id: 'broken_elevator_doors',
    name: 'Broken Elevator Doors',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_doors', 'tiling_wall', 'damaged_prop'],
    sceneTags: ['elevator', 'broken', 'doors', 'modular', 'corridor', 'industrial', 'damaged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'rusty_industrial', 'hospital_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        damageLevel: { type: 'select', group: 'structure', default: 'derailed', options: ['jammed', 'derailed', 'collapsed'] },
        hasCautionSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Derailed Corridor Doors', values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 3.0, damageLevel: 'derailed', hasCautionSign: true, openAmount: 0.35, nightMode: false } },
        compact_min: { label: 'Low Jammed Doors', values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 2.6, damageLevel: 'jammed', hasCautionSign: false, openAmount: 0.15, nightMode: false } },
        grand_max: { label: 'Tall Collapsed Shaft', values: { colorway: 'rusty_industrial', accentColor: '', wallHeight: 3.4, damageLevel: 'collapsed', hasCautionSign: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Emergency Alert Night', values: { colorway: 'brushed_steel', accentColor: '#FF3B30', wallHeight: 3.0, damageLevel: 'derailed', hasCautionSign: false, openAmount: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Clinic Collapsed Doors', values: { colorway: 'hospital_mint', accentColor: '#FF9E2C', wallHeight: 3.2, damageLevel: 'collapsed', hasCautionSign: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['corridor_wall_damaged', 'flickering_ceiling_panel', 'maintenance_breaker_box', 'out_of_order_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'rusty_industrial', 'hospital_mint'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const damageLevel = pick(options.damageLevel, ['jammed', 'derailed', 'collapsed'], 'derailed');
    const hasCautionSign = options.hasCautionSign !== undefined ? Boolean(options.hasCautionSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, damageLevel, hasCautionSign, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_steel: {
            wall: '#8B929B', trim: '#4A525D', door: '#A9B4C0', shaft: '#2B3038',
            iron: '#363C45', rubber: '#23272D', hazard: '#E8B62B', alert: '#FF3B30'
        },
        rusty_industrial: {
            wall: '#7C746B', trim: '#5B4638', door: '#8F7B6A', shaft: '#282422',
            iron: '#3D3530', rubber: '#221F1D', hazard: '#D99B26', alert: '#FF6B2C'
        },
        hospital_mint: {
            wall: '#B8C9C3', trim: '#5C746E', door: '#9EB2AC', shaft: '#2A3331',
            iron: '#394442', rubber: '#242B2A', hazard: '#E6B830', alert: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const alertHex = resolveHex(accentColor, pal.alert);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        corniceH: 0.20,
        dadoH: 0.36,
        doorW: 1.12,
        doorH: 2.04,
        sillH: 0.036,
        leafW: 0.55,
        leafD: 0.052,
        maxSlide: 0.36,
        pocketZ: 0.015,
        frontFasciaD: 0.08,
        rearSlabD: 0.10,
        rCable: 0.011,
        rButton: 0.016,
        rBeacon: 0.044
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matWall = makeMat('mat_elev_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_elev_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.26, hdrMetalness: 0.55, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDoor = makeMat('mat_elev_door', 'primary_surface', {
        color: pal.door, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShaft = makeMat('mat_elev_shaft', 'stone_mineral', {
        color: pal.shaft, roughness: 0.90, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_elev_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_elev_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_elev_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.50, metalness: 0.04
    });
    const matGlass = makeMat('mat_elev_glass', 'glass_clear', {
        color: '#A8D4E6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matAlert = makeMat('mat_elev_alert', 'emissive_core', {
        color: alertHex, roughness: 0.14, metalness: 0.06,
        emissive: alertHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: alertHex, dayEmissiveIntensity: 0.45,
        nightEmissive: alertHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matLedDecal = makeCanvasDecal('mat_elev_led_screen', (ctx, w, h) => {
        ctx.fillStyle = '#12151A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B323D';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = alertHex;
        ctx.font = 'bold 110px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(damageLevel === 'collapsed' ? 'ERR' : 'E-4', w * 0.42, h * 0.54, w * 0.56);
        ctx.beginPath();
        ctx.moveTo(w * 0.78, h * 0.28);
        ctx.lineTo(w * 0.88, h * 0.56);
        ctx.lineTo(w * 0.68, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.12);
        ctx.lineTo(w * 0.46, h * 0.52);
        ctx.lineTo(w * 0.38, h * 0.88);
        ctx.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: alertHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: alertHex, dayEmissiveIntensity: 0.38,
        nightEmissive: alertHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_elev_caution_sign', (ctx, w, h) => {
        ctx.fillStyle = '#F2C037';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2024';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillRect(0, h - 54, w, 54);
        ctx.strokeStyle = '#1D2024';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 70, w - 36, h - 140);
        ctx.fillStyle = '#F2C037';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARNING', w * 0.5, 29, w * 0.85);
        ctx.fillStyle = '#1D2024';
        ctx.font = 'bold 56px sans-serif';
        ctx.fillText('OUT OF', w * 0.5, h * 0.40, w * 0.78);
        ctx.fillText('ORDER', w * 0.5, h * 0.62, w * 0.78);
    }, { width: 256, height: 256, transparent: false, roughness: 0.56, metalness: 0.04 });

    const matHazardTapeDecal = makeCanvasDecal('mat_elev_hazard_tape', (ctx, w, h) => {
        ctx.fillStyle = '#E8B62B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 72) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + 34, h);
            ctx.lineTo(sx + 34 + h * 0.65, 0);
            ctx.lineTo(sx + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, transparent: false, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const aHex = rHex(applied.accentColor, p.alert);
        if (matByName.mat_elev_wall) matByName.mat_elev_wall.color.set(p.wall);
        if (matByName.mat_elev_trim) matByName.mat_elev_trim.color.set(p.trim);
        if (matByName.mat_elev_door) matByName.mat_elev_door.color.set(p.door);
        if (matByName.mat_elev_shaft) matByName.mat_elev_shaft.color.set(p.shaft);
        if (matByName.mat_elev_iron) matByName.mat_elev_iron.color.set(p.iron);
        if (matByName.mat_elev_hazard) matByName.mat_elev_hazard.color.set(p.hazard);
        if (matByName.mat_elev_alert) {
            matByName.mat_elev_alert.color.set(aHex);
            setDayEmissive(matByName.mat_elev_alert, aHex, 0.45);
            setNightEmissive(matByName.mat_elev_alert, aHex, 1.75);
        }
        if (matByName.mat_elev_led_screen) {
            setDayEmissive(matByName.mat_elev_led_screen, aHex, 0.38);
            setNightEmissive(matByName.mat_elev_led_screen, aHex, 1.35);
        }
    });

    // 1. Primary 2.000m Pocket-Wall Shell (Flat x=+-1.0 mating faces, zero Z-fighting)
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const bodyH = L.wallH - L.corniceH;
    const frontZ = L.wallD * 0.5 - L.frontFasciaD * 0.5;
    const rearZ = -L.wallD * 0.5 + L.rearSlabD * 0.5;
    const capD = L.wallD - L.frontFasciaD - L.rearSlabD;
    const capZ = (frontZ - L.frontFasciaD * 0.5 + rearZ + L.rearSlabD * 0.5) * 0.5;

    const frontPierGeo = makeRoundedBox(sidePierW, bodyH, L.frontFasciaD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const rearPierGeo = makeRoundedBox(sidePierW, bodyH, L.rearSlabD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const endCapGeo = makeRoundedBox(0.056, bodyH, capD, 0.006, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.008, L.dadoH, 0.026, 0.008, 1, smooth);

    const pierLGroup = [];
    const pierRGroup = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const fPier = markNamedPart(makeMesh(`wall_pier_front_${tag}`, frontPierGeo, matWall));
        fPier.position.set(px, bodyH * 0.5, frontZ);
        const rPier = makeMesh(`wall_pier_rear_${tag}`, rearPierGeo, matWall);
        rPier.position.set(px, bodyH * 0.5, rearZ);
        const eCap = makeMesh(`wall_pier_cap_${tag}`, endCapGeo, matWall);
        eCap.position.set(sgn * (L.wallW * 0.5 - 0.028), bodyH * 0.5, capZ);

        const dadoF = makeMesh(`wall_dado_front_${tag}`, dadoGeo, matTrim);
        dadoF.position.set(px, L.dadoH * 0.5, L.wallD * 0.5 + 0.011);
        const dadoR = makeMesh(`wall_dado_rear_${tag}`, dadoGeo, matTrim);
        dadoR.position.set(px, L.dadoH * 0.5, -L.wallD * 0.5 - 0.011);

        const jambCol = markNamedPart(makeMesh(`door_jamb_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.doorH + 0.08, 0.056, 0.010, 2, smooth)), matTrim));
        jambCol.position.set(sgn * (L.doorW * 0.5 + 0.042), (L.doorH + 0.08) * 0.5, L.wallD * 0.5 + 0.018);

        animGroup.add(fPier, rPier, eCap, dadoF, dadoR, jambCol);
        if (sgn < 0) pierLGroup.push(fPier, rPier, eCap);
        else pierRGroup.push(fPier, rPier, eCap);
    }
    frontPierGeo.dispose();
    rearPierGeo.dispose();
    endCapGeo.dispose();
    dadoGeo.dispose();

    const headerH = bodyH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    const jambLintel = markNamedPart(makeMesh('door_jamb_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.17, 0.095, 0.060, 0.010, 2, smooth)), matTrim));
    jambLintel.position.set(0, L.doorH + 0.048, L.wallD * 0.5 + 0.020);
    animGroup.add(headerMesh, cornice, jambLintel);

    // Floor threshold sill with recessed track grooves
    const sillBase = markNamedPart(makeMesh('door_floor_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, L.sillH, L.wallD + 0.036, 0.006, 1, 2.6)), matIron));
    sillBase.position.set(0, L.sillH * 0.5, 0.008);
    const sillGroove = makeMesh('door_sill_groove', makeRoundedBox(L.doorW - 0.02, 0.010, 0.024, 0.003, 1, 2.5), matRubber);
    sillGroove.position.set(0, L.sillH + 0.002, L.pocketZ);
    const topTrackRail = makeMesh('door_top_track_rail', makeRoundedBox(L.doorW + 0.36, 0.044, 0.046, 0.006, 1, 2.6), matIron);
    topTrackRail.position.set(0, L.doorH - 0.022, L.pocketZ);
    animGroup.add(sillBase, sillGroove, topTrackRail);

    // 2. Recessed Elevator Shaft Vestibule (recessDepth 0.20m >= 0.18m, hollow interior)
    const shaftVestibule = markNamedPart(makeMesh('elevator_shaft_vestibule', makeRecessedPanel(L.doorW, L.doorH - L.sillH, 0.24, 0.05, 0.20, 0.008), matShaft));
    shaftVestibule.position.set(0, L.sillH + (L.doorH - L.sillH) * 0.5, -0.052);
    shaftVestibule.userData.aoOccluder = false;
    animGroup.add(shaftVestibule);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const guideRail = makeMesh(`shaft_guide_rail_${tag}`, makeRoundedBox(0.038, L.doorH - 0.12, 0.042, 0.006, 1, 2.6), matIron);
        guideRail.position.set(sgn * 0.44, L.sillH + (L.doorH - 0.12) * 0.5, -0.10);
        const hoistCable = makeStrutBetween(`shaft_hoist_cable_${tag}`, [sgn * 0.16, L.sillH + 0.02, -0.11], [sgn * 0.16, L.doorH - 0.04, -0.11], [0.008, 0.008], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup });
        animGroup.add(guideRail, hoistCable);
    }

    // Back-3/4 & Top-Down Mechanical Detailing (shaft ribs, rear junction box, top conduit brackets)
    const rearBox = markNamedPart(makeMesh('shaft_rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.42, 0.11, 0.012, 2, smooth)), matIron));
    rearBox.position.set(-0.76, 1.46, -L.wallD * 0.5 - 0.045);
    const rearConduit = makeStrutBetween('shaft_rear_conduit', [-0.76, 1.65, -L.wallD * 0.5 - 0.045], [-0.76, L.wallH - 0.24, -L.wallD * 0.5 - 0.045], [0.018, 0.018], matTrim, { embed: 0.02, radialSeg: 8, parent: animGroup });
    const rearAccessPlate = makeMesh('shaft_rear_access_plate', makeRoundedBox(0.54, 0.34, 0.024, 0.008, 1, 2.5), matTrim);
    rearAccessPlate.position.set(0, L.doorH + headerH * 0.5, -L.wallD * 0.5 - 0.010);
    animGroup.add(rearBox, rearConduit, rearAccessPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const topBracket = makeMesh(`cornice_cable_tray_${tag}`, makeRoundedBox(0.28, 0.046, 0.18, 0.008, 1, 2.5), matIron);
        topBracket.position.set(sgn * 0.62, L.wallH + 0.016, -0.02);
        animGroup.add(topBracket);
    }

    // 3. Articulated Broken Sliding Doors (prismatic_slide, zeroed rest pose)
    const leafH = L.doorH - L.sillH - 0.04;
    const leftSlide = -openAmount * L.maxSlide;
    const rightBaseSlide = openAmount * L.maxSlide;
    const rightExtraJam = damageLevel === 'jammed' ? 0.06 : (damageLevel === 'derailed' ? 0.10 : 0.14);
    const rightSlide = Math.min(L.maxSlide, rightBaseSlide + rightExtraJam * (1 - openAmount * 0.5));

    const leftTiltZ = damageLevel === 'collapsed' ? 0.032 : 0.0;
    const rightTiltZ = damageLevel === 'jammed' ? -0.024 : (damageLevel === 'derailed' ? -0.088 : -0.135);
    const rightTiltX = damageLevel === 'jammed' ? 0.010 : (damageLevel === 'derailed' ? 0.030 : 0.046);
    const leftLiftY = L.leafW * 0.5 * Math.sin(Math.abs(leftTiltZ));
    const rightLiftY = L.leafW * 0.5 * Math.sin(Math.abs(rightTiltZ)) + (damageLevel === 'jammed' ? 0.0 : 0.008);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.leafW * 0.5 - 0.006, L.sillH + 0.012, L.pocketZ], {
        role: 'door_slide_left', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, leftTiltZ], pos: [leftSlide, leftLiftY, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.leafW * 0.5 + 0.006, L.sillH + 0.012, L.pocketZ], {
        role: 'door_slide_right', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [rightTiltX, 0, rightTiltZ], pos: [rightSlide, rightLiftY, 0] });

    const buildDoorLeaf = (tag, host, isRight) => {
        const sgn = isRight ? 1 : -1;
        const leafBody = markNamedPart(makeMesh(`elevator_door_leaf_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, leafH, L.leafD, 0.010, 2, smooth)), matDoor));
        leafBody.position.set(0, leafH * 0.5, 0);
        const bumper = makeMesh(`door_rubber_bumper_${tag}`, makeRoundedBox(0.022, leafH - 0.02, L.leafD + 0.008, 0.006, 1, 2.5), matRubber);
        bumper.position.set(-sgn * (L.leafW * 0.5 - 0.004), leafH * 0.5, 0);
        const kickPlate = makeMesh(`door_kickplate_${tag}`, makeRoundedBox(L.leafW - 0.036, 0.24, L.leafD + 0.012, 0.006, 1, 2.6), matIron);
        kickPlate.position.set(0, 0.13, 0);
        const midSeam = makeMesh(`door_reveal_band_${tag}`, makeRoundedBox(L.leafW - 0.04, 0.026, L.leafD + 0.008, 0.004, 1, 2.6), matTrim);
        midSeam.position.set(0, 1.02, 0);
        const rollerBracket = makeMesh(`door_roller_carriage_${tag}`, makeRoundedBox(0.14, 0.044, 0.038, 0.006, 1, 2.5), matIron);
        rollerBracket.position.set(sgn * 0.12, leafH + 0.012, 0);
        host.add(leafBody, bumper, kickPlate, midSeam, rollerBracket);
        return leafBody;
    };

    const leafLMesh = buildDoorLeaf('l', doorLOff, false);
    buildDoorLeaf('r', doorROff, true);

    // 4. Overhead Damaged Floor Indicator Display
    const indY = L.doorH + Math.min(0.28, headerH * 0.48);
    const indBezel = markNamedPart(makeMesh('floor_indicator_bezel', makeRecessedPanel(0.46, 0.22, 0.072, 0.028, 0.032, 0.008), matIron));
    indBezel.position.set(0, indY, L.wallD * 0.5 + 0.026);
    indBezel.rotation.z = damageLevel === 'jammed' ? -0.02 : -0.065;
    const indScreenHost = makeMesh('floor_indicator_screen', makeRoundedBox(0.39, 0.155, 0.016, 0.004, 1, 2.5), matShaft);
    indScreenHost.position.set(0, 0, -0.004);
    indBezel.add(indScreenHost);
    mountSurfaceDecal('floor_indicator_led_decal', indScreenHost, matLedDecal, [0.37, 0.142], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: indBezel
    });
    const indGlass = makeMesh('floor_indicator_glass', makeRoundedBox(0.40, 0.165, 0.008, 0.003, 1, 2.5), matGlass, false);
    indGlass.position.set(0, 0, 0.024);
    indBezel.add(indGlass);
    animGroup.add(indBezel);

    // 5. Damaged Wall Call Button Panel (Right Pier)
    const callPlate = markNamedPart(makeMesh('elevator_call_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.30, 0.032, 0.008, 2, smooth)), matDoor));
    callPlate.position.set(0.77, 1.16, L.wallD * 0.5 + 0.012);
    callPlate.rotation.z = damageLevel === 'jammed' ? 0.02 : 0.075;
    const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.012], [L.rButton * 0.85, 0.018], [0, 0.018]], 10);
    btnGeo.rotateX(Math.PI * 0.5);
    const btnUp = makeMesh('call_button_up', btnGeo, matAlert, false);
    btnUp.position.set(0, 0.052, 0.012);
    const btnDown = makeMesh('call_button_down', btnGeo, matIron);
    btnDown.position.set(0, -0.048, 0.010);
    btnDown.rotation.y = 0.24;
    callPlate.add(btnUp, btnDown);
    btnGeo.dispose();
    animGroup.add(callPlate);

    // 6. Emergency Warning Beacon (Left Pier)
    const beaconBase = markNamedPart(makeMesh('emergency_beacon_base', makeRoundedBox(0.12, 0.14, 0.085, 0.012, 1, smooth), matIron));
    beaconBase.position.set(-0.77, 1.88, L.wallD * 0.5 + 0.036);
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.036], [L.rBeacon * 0.84, 0.068], [L.rBeacon * 0.45, 0.088], [0, 0.094]
    ], 12);
    domeGeo.rotateX(Math.PI * 0.5);
    const beaconCore = makeMesh('emergency_beacon_core', domeGeo, matAlert, false);
    beaconCore.scale.set(0.68, 0.68, 0.72);
    beaconCore.position.set(0, 0, 0.032);
    const beaconDome = makeMesh('emergency_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(0, 0, 0.032);
    beaconBase.add(beaconCore, beaconDome);
    domeGeo.dispose();
    animGroup.add(beaconBase);

    // 7. Structure-Driven Damage Details (Dangling Cables, Wedged Debris, Detached Trim)
    if (damageLevel === 'derailed' || damageLevel === 'collapsed') {
        const cable1Geo = makeTaperedTube([
            [0.26, L.doorH + 0.04, L.wallD * 0.5 + 0.01],
            [0.32, L.doorH - 0.16, L.wallD * 0.5 + 0.07],
            [0.24, L.doorH - 0.36, L.wallD * 0.5 + 0.04],
            [0.29, L.doorH - 0.52, L.wallD * 0.5 + 0.08]
        ], L.rCable, 12, 6);
        const cable2Geo = makeTaperedTube([
            [-0.22, L.doorH + 0.04, L.wallD * 0.5 + 0.01],
            [-0.28, L.doorH - 0.14, L.wallD * 0.5 + 0.06],
            [-0.19, L.doorH - 0.30, L.wallD * 0.5 + 0.03]
        ], L.rCable * 0.85, 10, 6);
        const cable1 = markNamedPart(makeMesh('header_dangling_cable_r', cable1Geo, matRubber));
        const cable2 = makeMesh('header_dangling_cable_l', cable2Geo, matRubber);
        const sparkTip = makeMesh('cable_spark_tip', makeRoundedBox(0.024, 0.024, 0.024, 0.006, 1, 2.2), matAlert, false);
        sparkTip.position.set(0.29, L.doorH - 0.52, L.wallD * 0.5 + 0.08);
        animGroup.add(cable1, cable2, sparkTip);
        cable1Geo.dispose();
        cable2Geo.dispose();
    }

    if (damageLevel === 'collapsed') {
        const looseTrim = markNamedPart(makeMesh('detached_header_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.042, 0.036, 0.006, 1, 2.6)), matTrim));
        looseTrim.position.set(0.18, L.doorH - 0.06, L.wallD * 0.5 + 0.042);
        looseTrim.rotation.set(0.06, 0.08, -0.22);
        const wedgedBar = markNamedPart(makeMesh('wedged_crowbar_debris', bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.034, 0.42, 0.008, 1, 2.6)), matIron));
        wedgedBar.position.set(0.08, L.sillH + 0.028, 0.09);
        wedgedBar.rotation.set(0.04, 0.34, 0.08);
        animGroup.add(looseTrim, wedgedBar);
    }

    // 8. Structure-Driven Caution Placard & Diagonal Hazard Bar
    if (hasCautionSign) {
        const signBoard = markNamedPart(makeMesh('caution_placard_board', makeRoundedBox(0.28, 0.28, 0.012, 0.004, 1, 2.5), matHazard));
        signBoard.position.set(-0.02, 1.38, L.leafD * 0.5 + 0.008);
        signBoard.rotation.z = -0.05;
        doorLOff.add(signBoard);
        mountSurfaceDecal('caution_sign_decal', signBoard, matSignDecal, [0.26, 0.26], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signBoard
        });

        const hazardBar = markNamedPart(makeMesh('doorway_hazard_bar', makeRoundedBox(L.doorW + 0.14, 0.082, 0.024, 0.006, 1, 2.5), matHazard));
        hazardBar.position.set(0, 1.06, L.wallD * 0.5 + 0.056);
        hazardBar.rotation.z = -0.085;
        animGroup.add(hazardBar);
        mountSurfaceDecal('doorway_hazard_tape_decal', hazardBar, matHazardTapeDecal, [L.doorW + 0.11, 0.072], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hazardBar
        });
    }

    // 9. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.77, 1.38, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierLGroup, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRGroup, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafLMesh, { name: 'col_door_left', type: 'box', parentNode: doorLPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}