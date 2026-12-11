// Asset: cloning_vats_facility | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS biotech cloning facility with translucent nutrient vats,
// suspended specimen cores, recessed blast vestibule, rear nutrient drums, and rotary cooling tower.

export const meta = {
    id: 'cloning_vats_facility',
    name: 'Cloning Vats Facility',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'glowing_vats'],
    sceneTags: ['building', 'cloning_vats', 'biotech', 'scifi', 'rts', 'facility', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_teal', options: ['bio_teal', 'crimson_syndicate', 'amber_hazmat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.2, max: 5.8, step: 0.4 },
        vatCount: { type: 'select', group: 'structure', default: 'twin', options: ['twin', 'triple'] },
        hasCoolingTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio-Teal Lab', values: { colorway: 'bio_teal', accentColor: '', footprintWidth: 5.0, vatCount: 'twin', hasCoolingTower: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Vats', values: { colorway: 'bio_teal', accentColor: '', footprintWidth: 4.2, vatCount: 'twin', hasCoolingTower: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Syndicate Mega-Lab', values: { colorway: 'crimson_syndicate', accentColor: '', footprintWidth: 5.8, vatCount: 'triple', hasCoolingTower: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Incubation Shift', values: { colorway: 'bio_teal', accentColor: '#00E5FF', footprintWidth: 5.0, vatCount: 'triple', hasCoolingTower: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazmat Aux Array', values: { colorway: 'amber_hazmat', accentColor: '#FF9E2C', footprintWidth: 5.4, vatCount: 'twin', hasCoolingTower: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'bio_containment_pod', 'fusion_power_plant', 'armored_harvester_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_teal', 'crimson_syndicate', 'amber_hazmat'], 'bio_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.8, 5.0);
    const vatCount = pick(options.vatCount, ['twin', 'triple'], 'twin');
    const hasCoolingTower = options.hasCoolingTower !== undefined ? Boolean(options.hasCoolingTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, vatCount, hasCoolingTower, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bio_teal: { armor: '#DCE4EC', trim: '#465466', concrete: '#6A737E', steel: '#A8B7C6', brass: '#D4A24C', fluid: '#00E5C8', beacon: '#00E5FF', clone: '#8CEAD9' },
        crimson_syndicate: { armor: '#3B404A', trim: '#8F2D3A', concrete: '#565D68', steel: '#9AA6B4', brass: '#D69A42', fluid: '#FF3B6B', beacon: '#FF5277', clone: '#FF9BB3' },
        amber_hazmat: { armor: '#E6DEC8', trim: '#C87D28', concrete: '#6E6D66', steel: '#9BA5AF', brass: '#D4A24C', fluid: '#6CE048', beacon: '#FF9E2C', clone: '#B8F296' }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_teal;
    const fluidHex = resolveHex(accentColor, pal.fluid);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const numVats = vatCount === 'triple' ? 3 : 2;
    const plinthW = (footprintWidth + 1.1) * S;
    const plinthD = 5.4 * S;
    const plinthH = 0.28 * S;
    const bunkerW = footprintWidth * 0.58 * S;
    const bunkerH = 2.62 * S;
    const bunkerD = 2.52 * S;
    const bunkerX = -plinthW * 0.14;
    const bunkerZ = -plinthD * 0.16;
    const vatDeckW = (numVats === 3 ? 2.96 : 2.16) * S;
    const vatDeckH = 0.34 * S;
    const vatDeckD = 1.46 * S;
    const vatDeckX = plinthW * 0.12;
    const vatDeckZ = plinthD * 0.23;

    const L = strictLayout({
        S, numVats, hasCoolingTower: hasCoolingTower ? 1 : 0,
        plinthW, plinthH, plinthD,
        deckY: plinthH - 0.02 * S,
        bunkerW, bunkerH, bunkerD, bunkerX, bunkerZ,
        bunkerFrontZ: bunkerZ + bunkerD * 0.5,
        bunkerRearZ: bunkerZ - bunkerD * 0.5,
        doorX: bunkerX - bunkerW * 0.16,
        doorW: 0.96 * S, doorH: 1.56 * S,
        vatDeckW, vatDeckH, vatDeckD, vatDeckX, vatDeckZ,
        vatBaseY: plinthH + vatDeckH - 0.02 * S,
        rVat: 0.36 * S, vatH: 1.72 * S,
        rFluid: 0.29 * S,
        towerX: plinthW * 0.28, towerZ: -plinthD * 0.18,
        rTower: 0.68 * S, towerH: 3.18 * S,
        rDrum: 0.30 * S, drumLen: 1.38 * S
    });

    const matConcrete = makeMat('mat_cvf_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matArmor = makeMat('mat_cvf_armor', 'primary_surface', { color: pal.armor, roughness: 0.48, metalness: 0.08, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_cvf_trim', 'secondary_trim', { color: pal.trim, roughness: 0.60, metalness: 0.16 });
    const matSteel = makeMat('mat_cvf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_cvf_dark_iron', 'metal_hardware', { color: '#343B45', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_cvf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matClone = makeMat('mat_cvf_clone', 'organic_skin', { color: pal.clone, roughness: 0.42, metalness: 0.04 });
    const matGlass = makeMat('mat_cvf_glass', 'glass_clear', {
        color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matFluid = makeMat('mat_cvf_fluid', 'emissive_core', {
        color: fluidHex, roughness: 0.14, metalness: 0.05,
        emissive: fluidHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: fluidHex, dayEmissiveIntensity: 0.38,
        nightEmissive: fluidHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_cvf_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.16, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matFluid, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_teal;
        const fHex = rHex(applied.accentColor, p.fluid);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_cvf_armor) matByName.mat_cvf_armor.color.set(p.armor);
        if (matByName.mat_cvf_trim) matByName.mat_cvf_trim.color.set(p.trim);
        if (matByName.mat_cvf_concrete) matByName.mat_cvf_concrete.color.set(p.concrete);
        if (matByName.mat_cvf_clone) matByName.mat_cvf_clone.color.set(p.clone);
        if (matByName.mat_cvf_fluid) {
            matByName.mat_cvf_fluid.color.set(fHex);
            setDayEmissive(matByName.mat_cvf_fluid, fHex, 0.38);
            setNightEmissive(matByName.mat_cvf_fluid, fHex, 1.35);
        }
        if (matByName.mat_cvf_beacon) {
            matByName.mat_cvf_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_cvf_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_cvf_beacon, bHex, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.35;

    // 1. Stepped Foundation Plinth & Front Entry Ramp
    const plinth = markNamedPart(makeMesh('facility_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('facility_plinth_collar', makeRoundedBox(L.plinthW - 0.18 * S, 0.07 * S, L.plinthD - 0.18 * S, 0.03 * S, 1, 2.5), matTrim);
    plinthCollar.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(plinthCollar);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bmp = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matDarkIron);
            bmp.position.set(sx * (L.plinthW * 0.5 - 0.24 * S), L.plinthH * 0.55, sz * (L.plinthD * 0.5 - 0.24 * S));
            animGroup.add(bmp);
        }
    }
    bumperGeo.dispose();

    const rampW = 1.24 * S;
    const ramp = markNamedPart(makeMesh('entry_access_ramp', makeRoundedBox(rampW, 0.16 * S, 0.72 * S, 0.03 * S, 2, 2.4), matSteel));
    ramp.position.set(L.doorX, L.plinthH * 0.42, L.plinthD * 0.5 - 0.38 * S);
    ramp.rotation.x = 0.22;
    animGroup.add(ramp);

    // 2. Main Armored Biotech Bunker Core
    const bunkerCore = markNamedPart(makeMesh('bunker_lab_core', makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.12 * S, 2, smooth, 0.92), matArmor));
    bunkerCore.position.set(L.bunkerX, L.deckY + L.bunkerH * 0.5, L.bunkerZ);
    animGroup.add(bunkerCore);

    const bunkerDado = makeMesh('bunker_armored_dado', makeRoundedBox(L.bunkerW + 0.12 * S, 0.54 * S, L.bunkerD + 0.12 * S, 0.06 * S, 2, 2.45), matTrim);
    bunkerDado.position.set(L.bunkerX, L.deckY + 0.27 * S, L.bunkerZ);
    animGroup.add(bunkerDado);

    const roofDeckY = L.deckY + L.bunkerH - 0.04 * S;
    const bunkerRoof = markNamedPart(makeMesh('bunker_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.96, 0.24 * S, L.bunkerD * 0.96, 0.06 * S, 2, 2.4)), matTrim));
    bunkerRoof.position.set(L.bunkerX, roofDeckY + 0.12 * S, L.bunkerZ);
    animGroup.add(bunkerRoof);

    // Structural armored buttresses on sides & rear for rich 3/4 and back silhouette
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.bunkerH * 0.88, 0.34 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const rx of [-L.bunkerW * 0.32, 0, L.bunkerW * 0.32]) {
        const rearRib = makeMesh(`bunker_rear_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, ribGeo, matDarkIron);
        rearRib.position.set(L.bunkerX + rx, L.deckY + L.bunkerH * 0.44, L.bunkerRearZ - 0.04 * S);
        animGroup.add(rearRib);
    }
    ribGeo.dispose();

    // Recessed Front Blast Door Vestibule & Canopy Hood
    const doorTaperZ = L.bunkerFrontZ - L.bunkerD * 0.5 * 0.08 * ((L.doorH * 0.5) / L.bunkerH);
    const blastDoor = markNamedPart(makeMesh('blast_door_vestibule', makeRecessedPanel(L.doorW, L.doorH, 0.32 * S, 0.11 * S, 0.20 * S, 0.025 * S), matDarkIron));
    blastDoor.position.set(L.doorX, L.deckY + L.doorH * 0.5 + 0.02 * S, doorTaperZ + 0.10 * S);
    animGroup.add(blastDoor);

    const doorSeam = makeMesh('blast_door_seam', makeRoundedBox(0.06 * S, L.doorH * 0.78, 0.05 * S, 0.01 * S, 1, 2.6), matBrass);
    doorSeam.position.set(L.doorX, L.deckY + L.doorH * 0.5 + 0.02 * S, doorTaperZ + 0.08 * S);
    animGroup.add(doorSeam);

    const doorHood = makeMesh('blast_door_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.22 * S, 0.58 * S, 0.04 * S, 2, 2.4)), matTrim);
    doorHood.position.set(L.doorX, L.deckY + L.doorH + 0.16 * S, doorTaperZ + 0.24 * S);
    animGroup.add(doorHood);

    const doorGlowStrip = makeMesh('blast_door_status_bar', makeRoundedBox(L.doorW * 0.62, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.6), matBeacon, false);
    doorGlowStrip.position.set(L.doorX, L.deckY + L.doorH + 0.16 * S, doorTaperZ + 0.52 * S);
    animGroup.add(doorGlowStrip);

    // Left-Side Telemetry Control Bay (-X side of bunker)
    const sideBayX = L.bunkerX - L.bunkerW * 0.5 * 0.96 - 0.06 * S;
    const sideBay = markNamedPart(makeMesh('side_telemetry_bay', makeRecessedPanel(0.26 * S, 0.92 * S, 1.18 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '-x' }), matDarkIron));
    sideBay.position.set(sideBayX, L.deckY + 1.38 * S, L.bunkerZ + 0.12 * S);
    animGroup.add(sideBay);

    const telemetryDecalMat = makeCanvasDecal('mat_cvf_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4A5C';
        ctx2d.lineWidth = 3;
        for (let gx = 32; gx < w; gx += 48) { ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke(); }
        for (let gy = 32; gy < h; gy += 48) { ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke(); }
        ctx2d.strokeStyle = fluidHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const x = 36 + (i / 40) * (w - 72);
            const y = h * 0.52 + Math.sin(i * 0.48) * 68;
            if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const x = 36 + (i / 40) * (w - 72);
            const y = h * 0.52 - Math.sin(i * 0.48) * 68;
            if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CLONE SEQUENCE // 98.4%', 34, 62, w - 68);
        ctx2d.fillStyle = fluidHex;
        ctx2d.fillRect(34, h - 58, (w - 68) * 0.78, 22);
    }, { width: 512, height: 384, transparent: false, roughness: 0.20, emissive: '#144B5C', emissiveIntensity: nightMode ? 0.95 : 0.35 });
    mountSurfaceDecal('telemetry_screen_decal', sideBay, telemetryDecalMat, [0.92 * S, 0.68 * S], { face: '-x', insideRecess: true, recessDepth: 0.12 * S, parent: animGroup });

    // Front Lintel Bio-Lab Plaque Decal
    const bioPlaqueMat = makeCanvasDecal('mat_cvf_bio_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: fluidHex, accentColor: pal.brass });
        ctx2d.fillStyle = 'rgba(18, 26, 36, 0.82)';
        ctx2d.fillRect(40, h * 0.36, w - 80, h * 0.28);
        ctx2d.fillStyle = '#F2FAFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BIO-VAT 04', w * 0.5, h * 0.55, w - 108);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('bunker_front_emblem', bunkerCore, bioPlaqueMat, [0.76 * S, 0.76 * S], {
        face: '+z', offsetUV: [L.bunkerW * 0.16, 0.42 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Roof Equipment: Vent Skylight, Sensor Pad & Circular Hazard Stencil (Top-Down Clarity)
    const roofVent = markNamedPart(makeMesh('bunker_roof_vent', makeRecessedPanel(L.bunkerW * 0.44, 0.26 * S, 0.86 * S, 0.08 * S, 0.14 * S, 0.02 * S, { upAxis: '+y' }), matDarkIron));
    roofVent.position.set(L.bunkerX - L.bunkerW * 0.18, roofDeckY + 0.30 * S, L.bunkerZ - 0.18 * S);
    animGroup.add(roofVent);

    const sensorPadGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.52 * S, 0.12 * S], [0.46 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const sensorPad = markNamedPart(makeMesh('roof_sensor_pad', sensorPadGeo, matSteel));
    sensorPad.position.set(L.bunkerX + L.bunkerW * 0.20, roofDeckY + 0.22 * S, L.bunkerZ + 0.18 * S);
    animGroup.add(sensorPad);
    sensorPadGeo.dispose();

    const padDecalMat = makeCanvasDecal('mat_cvf_roof_pad', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = beaconHex;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('V-4', w * 0.5, h * 0.56, w * 0.48);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36 });
    mountSurfaceDecal('roof_pad_stencil', sensorPad, padDecalMat, [0.80 * S, 0.80 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Front Elevated Bio-Vat Deck & Translucent Cloning Vats (Twin / Triple)
    const vatDeck = markNamedPart(makeMesh('bio_vat_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.vatDeckW, L.vatDeckH, L.vatDeckD, 0.07 * S, 2, smooth)), matTrim));
    vatDeck.position.set(L.vatDeckX, L.deckY + L.vatDeckH * 0.5, L.vatDeckZ);
    animGroup.add(vatDeck);

    const vatDeckTrim = makeMesh('bio_vat_deck_plate', makeRoundedBox(L.vatDeckW - 0.16 * S, 0.06 * S, L.vatDeckD - 0.16 * S, 0.025 * S, 1, 2.5), matSteel);
    vatDeckTrim.position.set(L.vatDeckX, L.deckY + L.vatDeckH + 0.02 * S, L.vatDeckZ);
    animGroup.add(vatDeckTrim);

    // Core Pivot for Suspended Clone Specimens (bobs gently inside nutrient fluid)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.vatDeckX, L.vatBaseY + L.vatH * 0.50, L.vatDeckZ], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.55 }
    });

    const vatPedGeo = makeLatheProfile([
        [0, 0], [L.rVat * 1.18, 0], [L.rVat * 1.14, 0.16 * S], [L.rVat * 1.04, 0.24 * S], [0, 0.24 * S]
    ], 16);
    const vatCapGeo = makeLatheProfile([
        [0, 0], [L.rVat * 1.06, 0], [L.rVat * 1.14, 0.10 * S], [L.rVat * 0.96, 0.24 * S], [L.rVat * 0.42, 0.32 * S], [0, 0.34 * S]
    ], 16);
    const vatGlassGeo = makeLatheProfile([
        [0, 0], [L.rVat, 0], [L.rVat, L.vatH - 0.36 * S], [0, L.vatH - 0.36 * S]
    ], 18);
    const vatFluidGeo = makeLatheProfile([
        [0, 0], [L.rFluid, 0], [L.rFluid, L.vatH - 0.44 * S], [0, L.vatH - 0.44 * S]
    ], 16);
    const cloneHeadGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.95, scaleY: 1.08, scaleZ: 0.95 });
    const cloneTorsoGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.88, scaleY: 1.48, scaleZ: 0.72 });

    const vatSpacing = L.numVats === 3 ? 0.96 * S : 1.08 * S;
    const vatBaseWorldY = L.vatBaseY + 0.02 * S;
    const vatMeshes = [];

    for (let i = 0; i < L.numVats; i++) {
        const localVx = (i - (L.numVats - 1) * 0.5) * vatSpacing;
        const vx = L.vatDeckX + localVx;
        const vz = L.vatDeckZ;

        const ped = markNamedPart(makeMesh(`cloning_vat_base_${i + 1}`, vatPedGeo, matDarkIron));
        ped.position.set(vx, vatBaseWorldY, vz);
        animGroup.add(ped);

        const fluid = makeMesh(`cloning_vat_fluid_${i + 1}`, vatFluidGeo, matFluid, false);
        fluid.position.set(vx, vatBaseWorldY + 0.22 * S, vz);
        animGroup.add(fluid);

        const glass = markNamedPart(makeMesh(`cloning_vat_glass_${i + 1}`, vatGlassGeo, matGlass, false));
        glass.position.set(vx, vatBaseWorldY + 0.20 * S, vz);
        animGroup.add(glass);
        vatMeshes.push(glass);

        const cap = markNamedPart(makeMesh(`cloning_vat_cap_${i + 1}`, vatCapGeo, matBrass));
        cap.position.set(vx, vatBaseWorldY + L.vatH - 0.18 * S, vz);
        animGroup.add(cap);

        // Suspended vinyl-chibi clone specimen inside core_pivot
        const cHead = makeMesh(`clone_specimen_head_${i + 1}`, cloneHeadGeo, matClone, false);
        cHead.position.set(localVx, 0.22 * S, 0);
        const cTorso = makeMesh(`clone_specimen_torso_${i + 1}`, cloneTorsoGeo, matClone, false);
        cTorso.position.set(localVx, -0.06 * S, 0);
        corePivot.add(cHead, cTorso);

        // 3 external vertical containment ribs around each glass vat
        for (let r = 0; r < 3; r++) {
            const ang = (r / 3) * Math.PI * 2 + Math.PI / 6;
            const rx = vx + Math.cos(ang) * (L.rVat + 0.045 * S);
            const rz = vz + Math.sin(ang) * (L.rVat + 0.045 * S);
            makeStrutBetween(
                `vat_${i + 1}_rib_${r + 1}`,
                [rx, vatBaseWorldY + 0.16 * S, rz],
                [rx, vatBaseWorldY + L.vatH - 0.10 * S, rz],
                0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Overhead nutrient feed pipe arching from vat cap back into the bunker wall
        const pipeTopY = vatBaseWorldY + L.vatH + 0.12 * S;
        const pipeTargetX = clamp(vx, L.bunkerX - L.bunkerW * 0.40, L.bunkerX + L.bunkerW * 0.40, L.bunkerX);
        const feedGeo = makeTaperedTube([
            [vx, pipeTopY - 0.04 * S, vz],
            [vx, pipeTopY + 0.24 * S, vz - 0.14 * S],
            [pipeTargetX, pipeTopY + 0.20 * S, L.bunkerFrontZ + 0.22 * S],
            [pipeTargetX, pipeTopY - 0.06 * S, L.bunkerFrontZ - 0.14 * S]
        ], 0.055 * S, 14, 8);
        const feedPipe = makeMesh(`vat_feed_pipe_${i + 1}`, feedGeo, matBrass);
        animGroup.add(feedPipe);
    }

    vatPedGeo.dispose(); vatCapGeo.dispose(); vatGlassGeo.dispose();
    vatFluidGeo.dispose(); cloneHeadGeo.dispose(); cloneTorsoGeo.dispose();

    // Front safety bollards along vat deck edge (clamped strictly inside plinth)
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.07 * S, 0.36 * S], [0.05 * S, 0.42 * S], [0, 0.43 * S]
    ], 10);
    for (const [bi, bx] of [
        [1, L.vatDeckX - L.vatDeckW * 0.42],
        [2, L.vatDeckX + L.vatDeckW * 0.42]
    ]) {
        const bol = makeMesh(`deck_bollard_${bi}`, bollardGeo, matBrass);
        bol.position.set(bx, L.deckY, Math.min(L.vatDeckZ + L.vatDeckD * 0.5 + 0.26 * S, L.plinthD * 0.5 - 0.22 * S));
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 4. Rear Nutrient Storage Drums & Cradle Manifold (Back-3/4 Detail)
    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5], [L.rDrum * 0.85, -L.drumLen * 0.5], [L.rDrum, -L.drumLen * 0.40],
        [L.rDrum, L.drumLen * 0.40], [L.rDrum * 0.85, L.drumLen * 0.5], [0, L.drumLen * 0.5]
    ], 14);
    const drumZ = Math.max(L.bunkerRearZ - 0.48 * S, -L.plinthD * 0.5 + L.rDrum + 0.16 * S);
    const drumY = L.deckY + L.rDrum + 0.14 * S;
    const rearDrum = markNamedPart(makeMesh('rear_nutrient_drum', drumGeo, matSteel));
    rearDrum.position.set(L.bunkerX, drumY, drumZ);
    rearDrum.rotation.z = Math.PI * 0.5;
    animGroup.add(rearDrum);
    drumGeo.dispose();

    const cradleGeo = makeRoundedBox(0.18 * S, 0.26 * S, L.rDrum * 1.85, 0.03 * S, 1, 2.5);
    for (const sx of [-0.42 * S, 0.42 * S]) {
        const cr = makeMesh(`drum_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matDarkIron);
        cr.position.set(L.bunkerX + sx, L.deckY + 0.13 * S, drumZ);
        animGroup.add(cr);
        makeStrutBetween(`drum_rear_pipe_${sx > 0 ? 'l' : 'r'}`, [L.bunkerX + sx, drumY + 0.10 * S, drumZ + L.rDrum * 0.6], [L.bunkerX + sx, drumY + 0.22 * S, L.bunkerRearZ + 0.08 * S], 0.05 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    }
    cradleGeo.dispose();

    // 5. Hero Asymmetric Focal Accent: Rear-Right Bio-Cooling Tower & Spinning Fan
    let towerBody = null;
    if (hasCoolingTower) {
        const towerGeo = makeLatheProfile([
            [0, 0], [L.rTower * 1.12, 0], [L.rTower * 1.04, 0.36 * S],
            [L.rTower * 0.86, L.towerH * 0.52], [L.rTower * 0.74, L.towerH * 0.84],
            [L.rTower * 0.84, L.towerH], [0, L.towerH]
        ], 18);
        towerBody = markNamedPart(makeMesh('bio_cooling_tower', towerGeo, matArmor));
        towerBody.position.set(L.towerX, L.deckY, L.towerZ);
        animGroup.add(towerBody);
        towerGeo.dispose();

        const towerCollarGeo = makeLatheProfile([
            [0, 0], [L.rTower * 0.90, 0], [L.rTower * 0.90, 0.22 * S], [L.rTower * 0.82, 0.26 * S], [0, 0.26 * S]
        ], 18);
        const towerCollar = makeMesh('cooling_tower_rim', towerCollarGeo, matTrim);
        towerCollar.position.set(L.towerX, L.deckY + L.towerH - 0.16 * S, L.towerZ);
        animGroup.add(towerCollar);
        towerCollarGeo.dispose();

        // Rotary Cooling Fan on top of tower
        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.towerX, L.deckY + L.towerH + 0.12 * S, L.towerZ], {
            role: 'cooling_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 36, spinAxis: 'y' }
        });
        const hubGeo = makeLatheProfile([
            [0, -0.06 * S], [0.16 * S, -0.06 * S], [0.14 * S, 0.08 * S], [0, 0.12 * S]
        ], 12);
        const fanHub = markNamedPart(makeMesh('cooling_fan_hub', hubGeo, matDarkIron));
        rotorPivot.add(fanHub);
        hubGeo.dispose();

        const bladeGeo = makeRoundedBox(0.46 * S, 0.035 * S, 0.14 * S, 0.012 * S, 1, 2.5);
        for (let b = 0; b < 5; b++) {
            const ang = (b / 5) * Math.PI * 2;
            const blade = makeMesh(`cooling_fan_blade_${b + 1}`, bladeGeo, matSteel);
            blade.position.set(Math.cos(ang) * 0.28 * S, 0.02 * S, Math.sin(ang) * 0.28 * S);
            blade.rotation.set(0.26, -ang, 0);
            rotorPivot.add(blade);
        }
        bladeGeo.dispose();

        // Twin coolant crossover pipes linking cooling tower to main bunker
        for (const py of [L.deckY + 1.15 * S, L.deckY + 1.92 * S]) {
            const pipeGeo = makeTaperedTube([
                [L.bunkerX + L.bunkerW * 0.44, py, L.towerZ],
                [(L.bunkerX + L.bunkerW * 0.44 + L.towerX) * 0.5, py + 0.12 * S, L.towerZ],
                [L.towerX - L.rTower * 0.68, py, L.towerZ]
            ], 0.095 * S, 10, 8);
            const cPipe = makeMesh(`coolant_bridge_pipe_${py > L.deckY + 1.5 * S ? 'top' : 'bot'}`, pipeGeo, matSteel);
            animGroup.add(cPipe);
        }

        // Tall aviation warning beacon mast beside cooling tower
        const mastX = L.towerX + L.rTower * 0.72;
        const mastZ = L.towerZ + 0.18 * S;
        makeStrutBetween('tower_beacon_mast', [mastX, L.deckY + 0.2 * S, mastZ], [mastX, L.deckY + L.towerH + 0.62 * S, mastZ], 0.035 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S });
        const beaconBulb = markNamedPart(makeMesh('tower_beacon_lamp', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBeacon, false));
        beaconBulb.position.set(mastX, L.deckY + L.towerH + 0.68 * S, mastZ);
        animGroup.add(beaconBulb);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.plinthD * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.bunkerX + L.bunkerW * 0.20, roofDeckY + 0.42 * S, L.bunkerZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.bunkerX, drumY, drumZ - L.rDrum - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_facility_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bunkerCore, { name: 'col_facility_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([vatDeck, ...vatMeshes], { name: 'col_facility_vats', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerBody) {
        addAutoCollider(towerBody, { name: 'col_cooling_tower', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}