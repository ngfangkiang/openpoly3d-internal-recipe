// Asset: modular_bunker_ladder | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked concrete bunker bulkhead with recessed steel ladder chute,
// hinged lockout gate (door_l_pivot), optional OSHA fall-arrest cage, and bulkhead emergency beacon.

export const meta = {
    id: 'modular_bunker_ladder',
    name: 'Modular Bunker Ladder',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_ladder', 'openable_gate', 'tiling_wall'],
    sceneTags: ['bunker', 'ladder', 'modular', 'industrial', 'military', 'bulkhead', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_olive', options: ['bunker_olive', 'concrete_hazard', 'arctic_silo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasEmergencyLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Bunker Access Bay', values: { colorway: 'bunker_olive', accentColor: '', wallHeight: 3.0, hasSafetyCage: true, hasEmergencyLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Shaft', values: { colorway: 'bunker_olive', accentColor: '', wallHeight: 2.6, hasSafetyCage: false, hasEmergencyLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Silo Ladder', values: { colorway: 'concrete_hazard', accentColor: '', wallHeight: 3.6, hasSafetyCage: true, hasEmergencyLight: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Night Alert Beacon', values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', wallHeight: 3.2, hasSafetyCage: false, hasEmergencyLight: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Arctic Silo Cage', values: { colorway: 'arctic_silo', accentColor: '#00E5FF', wallHeight: 2.8, hasSafetyCage: true, hasEmergencyLight: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_blast_door', 'modular_bunker_wall_vent', 'modular_bunker_floor_grate', 'modular_bunker_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_olive', 'concrete_hazard', 'arctic_silo'], 'bunker_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasEmergencyLight = options.hasEmergencyLight !== undefined ? Boolean(options.hasEmergencyLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSafetyCage, hasEmergencyLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_olive: { concrete: '#727974', trim: '#4B534D', steel: '#9AA5AE', darkIron: '#373D44', hazard: '#D99B26', beacon: '#FF9E2C', glass: '#B8E0F2' },
        concrete_hazard: { concrete: '#858B94', trim: '#545B64', steel: '#B4BFC9', darkIron: '#333940', hazard: '#E5A823', beacon: '#FF5A36', glass: '#CBE6F5' },
        arctic_silo: { concrete: '#C2CDD6', trim: '#7A8996', steel: '#A8B7C4', darkIron: '#3A4652', hazard: '#3A7CA5', beacon: '#00E5FF', glass: '#AEE8FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        corniceH: 0.22,
        bayW: 0.88,
        bayH: wallHeight - 0.38,
        ladderW: 0.52,
        ladderHalfW: 0.26,
        railZ: 0.19,
        rRail: 0.026,
        rRung: 0.017,
        rHoop: 0.016,
        rConduit: 0.018,
        rBeacon: 0.056,
        rBolt: 0.014,
        gateBotY: 0.56,
        gateH: 1.04,
        cageStartY: 1.84,
        cageDepth: 0.36,
        smooth: roleProfile.smoothness || 2.4
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.44, metalness: 0.12,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const gateDecalMat = makeCanvasDecal('decal_gate_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#24292E';
        const stripeW = Math.round(w * 0.12);
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - h * 0.45, h * 0.22);
            ctx.lineTo(sx - h * 0.45, h * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h * 0.78);
            ctx.lineTo(sx + stripeW, h * 0.78);
            ctx.lineTo(sx + stripeW - h * 0.45, h);
            ctx.lineTo(sx - h * 0.45, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2328';
        ctx.fillRect(w * 0.06, h * 0.26, w * 0.88, h * 0.48);
        ctx.fillStyle = '#F5C443';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUTHORIZED', w * 0.5, h * 0.43, w * 0.80);
        ctx.fillStyle = '#EAEFF4';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.fillText('SHAFT ACCESS B-04', w * 0.5, h * 0.62, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });

    const wallStencilMat = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(30, 35, 40, 0.82)';
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.12);
        ctx.fillRect(w * 0.06, h * 0.74, w * 0.88, h * 0.12);
        ctx.fillStyle = '#E5A823';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-04', w * 0.5, h * 0.48, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.84, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_olive;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.darkIron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.35);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Concrete Bulkhead Structure
    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.bayH + 0.04, L.wallD + 0.052, 0.014, 1, L.smooth));
    const ribGeo = makeRoundedBox(0.11, pierH - L.dadoH - 0.06, 0.075, 0.012, 1, L.smooth);

    let rightPierMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn < 0) rightPierMesh = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`bay_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.bayW * 0.5 + 0.048), (L.bayH + 0.04) * 0.5, 0);
        animGroup.add(pilaster);

        // Rear blast buttress ribs for Back-3/4 silhouette polish
        const rib = makeMesh(`rear_blast_rib_${tag}`, ribGeo, matTrim);
        rib.position.set(sgn * 0.72, L.dadoH + (pierH - L.dadoH - 0.06) * 0.5, -L.wallD * 0.5 - 0.025);
        animGroup.add(rib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    ribGeo.dispose();

    const headerH = pierH - L.bayH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.bayW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.bayH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down polish: steel walk-over grate lip on top deck
    const topGrate = markNamedPart(makeMesh('top_deck_grate', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.14, 0.028, L.wallD + 0.02, 0.008, 1, 2.5)), matDarkIron));
    topGrate.position.set(0, L.wallH + 0.004, 0);
    animGroup.add(topGrate);

    // 2. Recessed Central Ladder Chute & Steel Backing Plate
    const bayRecess = markNamedPart(makeMesh('ladder_bay_recess', makeRecessedPanel(L.bayW - 0.012, L.bayH, 0.24, 0.05, 0.20, 0.008), matTrim));
    bayRecess.position.set(0, L.bayH * 0.5, -0.04);
    bayRecess.userData.aoOccluder = false;
    animGroup.add(bayRecess);

    const backPlate = markNamedPart(makeMesh('bay_steel_backing', makeRoundedBox(L.bayW - 0.13, L.bayH - 0.10, 0.028, 0.008, 1, 2.5), matDarkIron));
    backPlate.position.set(0, L.bayH * 0.5, -0.108);
    animGroup.add(backPlate);

    // Rear industrial utility details (Back-3/4 view)
    const rearHatch = markNamedPart(makeMesh('rear_service_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.72, 0.048, 0.012, 1, 2.5)), matDarkIron));
    rearHatch.position.set(0, 1.18, -L.wallD * 0.5 - 0.014);
    animGroup.add(rearHatch);

    const rearConduitPts = [[-0.94, 2.15, -L.wallD * 0.5 - 0.036], [0.94, 2.15, -L.wallD * 0.5 - 0.036]];
    const rearConduit = makeMesh('rear_conduit_pipe', makeTaperedTube(rearConduitPts, L.rConduit, 8, 8), matSteel);
    animGroup.add(rearConduit);

    // 3. Hero Modular Steel Ladder Rails, Grab Loops, Anchor Shoes, Rungs & Brackets
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.048, 0.13, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.ladderHalfW;
        const railPts = [
            [rx, 0.02, L.railZ],
            [rx, L.wallH + 0.08, L.railZ],
            [rx, L.wallH + 0.28, L.railZ - 0.03],
            [rx, L.wallH + 0.33, L.railZ - 0.13],
            [rx, L.wallH + 0.25, -0.02],
            [rx, L.wallH - 0.04, -0.03]
        ];
        const rail = markNamedPart(makeMesh(`ladder_rail_${tag}`, makeTaperedTube(railPts, L.rRail, 22, 10), matSteel));
        animGroup.add(rail);

        const shoe = makeMesh(`rail_anchor_shoe_${tag}`, shoeGeo, matDarkIron);
        shoe.position.set(rx, 0.024, L.railZ);
        animGroup.add(shoe);

        const bracketCount = wallHeight >= 3.2 ? 4 : 3;
        for (let bi = 0; bi < bracketCount; bi++) {
            const by = 0.42 + (bi / (bracketCount - 1)) * (L.bayH - 0.68);
            makeStrutBetween(`rail_bracket_${tag}_${bi + 1}`, [rx, by, -0.115], [rx, by, L.railZ], [0.016, 0.016], matDarkIron, { embed: 0.016, radialSeg: 8, parent: animGroup });
            const flange = makeMesh(`rail_flange_${tag}_${bi + 1}`, boltGeo, matSteel);
            flange.rotation.x = Math.PI * 0.5;
            flange.position.set(rx, by, -0.092);
            animGroup.add(flange);
        }
    }
    shoeGeo.dispose();

    const rungCount = Math.max(6, Math.round((L.wallH - 0.36) / 0.32));
    const rungGeo = new THREE.CylinderGeometry(L.rRung, L.rRung, L.ladderW + 0.012, 10);
    rungGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < rungCount; i++) {
        const ry = 0.30 + (i / (rungCount - 1)) * (L.wallH - 0.48);
        const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matHazard);
        rung.position.set(0, ry, L.railZ);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 4. Articulated Security Lockout Gate (hinge_mechanism: door_l_pivot)
    const gateW = L.ladderW + 0.06;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.ladderHalfW - 0.03, L.gateBotY, L.railZ + 0.036], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'gate_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const gateFrame = markNamedPart(makeMesh('lockout_gate_frame', bakeConvexEdgeHighlight(makeRecessedPanel(gateW, L.gateH, 0.038, 0.048, 0.018, 0.008)), matDarkIron));
    gateFrame.position.set(gateW * 0.5, L.gateH * 0.5, 0);
    doorOff.add(gateFrame);

    const gatePlate = markNamedPart(makeMesh('lockout_gate_plate', makeRoundedBox(gateW - 0.08, L.gateH - 0.14, 0.022, 0.006, 1, 2.5), matHazard));
    gatePlate.position.set(gateW * 0.5, L.gateH * 0.5, 0.008);
    doorOff.add(gatePlate);

    mountSurfaceDecal('gate_hazard_sign', gatePlate, gateDecalMat, [gateW - 0.12, gateW - 0.12], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    const hingeGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.085, 8);
    for (const [hi, hy] of [[1, 0.18], [2, L.gateH - 0.18]]) {
        const knuckle = makeMesh(`gate_hinge_${hi}`, hingeGeo, matSteel);
        knuckle.position.set(0.0, hy, 0);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    const latchMesh = makeMesh('gate_padlock_hasp', bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.12, 0.042, 0.008, 1, 2.6)), matSteel);
    latchMesh.position.set(gateW - 0.02, L.gateH * 0.5, 0.018);
    doorOff.add(latchMesh);

    // 5. Optional Fall-Arrest Safety Cage (Structure Knob #1)
    if (hasSafetyCage) {
        const cageTopY = L.wallH - 0.14;
        const hoopCount = wallHeight >= 3.2 ? 4 : 3;
        const hoopYs = [];
        for (let hi = 0; hi < hoopCount; hi++) {
            const hy = L.cageStartY + (hi / (hoopCount - 1)) * (cageTopY - L.cageStartY);
            hoopYs.push(hy);
            const arcPts = [];
            const arcSegs = 12;
            for (let si = 0; si <= arcSegs; si++) {
                const a = Math.PI * (si / arcSegs);
                const px = -Math.cos(a) * (L.ladderHalfW + 0.04);
                const pz = L.railZ + Math.sin(a) * L.cageDepth;
                arcPts.push([px, hy, pz]);
            }
            const hoop = markNamedPart(makeMesh(`safety_cage_hoop_${hi + 1}`, makeTaperedTube(arcPts, L.rHoop, 18, 8, { profile: 'strap', aspect: 0.48 }), matHazard));
            animGroup.add(hoop);
        }
        const spineAngles = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75];
        for (let si = 0; si < spineAngles.length; si++) {
            const a = spineAngles[si];
            const sx = -Math.cos(a) * (L.ladderHalfW + 0.04);
            const sz = L.railZ + Math.sin(a) * L.cageDepth;
            makeStrutBetween(`safety_cage_spine_${si + 1}`, [sx, hoopYs[0], sz], [sx, hoopYs[hoopYs.length - 1], sz], [0.013, 0.013], matSteel, { embed: 0.012, radialSeg: 8, parent: animGroup });
        }
    }

    // 6. Optional Bulkhead Emergency Beacon & Conduit (Structure Knob #2 · Hero Asymmetry)
    if (hasEmergencyLight) {
        const bx = 0.72;
        const by = Math.min(L.wallH - 0.56, 2.38);
        const bz = L.wallD * 0.5;
        const beaconBase = markNamedPart(makeMesh('beacon_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.18, 0.08, 0.014, 1, 2.5)), matDarkIron));
        beaconBase.position.set(bx, by, bz + 0.025);
        animGroup.add(beaconBase);

        const domeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.05], [L.rBeacon * 0.72, 0.095], [0, 0.11]], 12);
        domeGeo.rotateX(Math.PI * 0.5);
        const beaconGlass = makeMesh('beacon_lens_dome', domeGeo, matGlass, false);
        beaconGlass.position.set(bx, by, bz + 0.055);
        animGroup.add(beaconGlass);
        domeGeo.dispose();

        const coreGeo = new THREE.SphereGeometry(L.rBeacon * 0.56, 10, 8);
        const beaconCore = markNamedPart(makeMesh('beacon_emitter_core', coreGeo, matBeacon, false));
        beaconCore.position.set(bx, by, bz + 0.085);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const conduitPts = [[bx, by + 0.08, bz + 0.032], [bx, L.wallH - L.corniceH - 0.02, bz + 0.032], [bx, L.wallH - L.corniceH + 0.02, bz - 0.02]];
        const beaconConduit = makeMesh('beacon_power_conduit', makeTaperedTube(conduitPts, L.rConduit * 0.85, 10, 8), matSteel);
        animGroup.add(beaconConduit);
    }

    // 7. Tertiary Right-Pier Comms Box, Concrete Form-Tie Bolts & Sector Stencil Decal
    const commsBox = markNamedPart(makeMesh('comms_alarm_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.085, 0.012, 1, 2.5)), matDarkIron));
    commsBox.position.set(-0.72, 1.38, L.wallD * 0.5 + 0.032);
    animGroup.add(commsBox);

    const commsLever = makeMesh('comms_pull_bar', makeRoundedBox(0.10, 0.032, 0.038, 0.006, 1, 2.5), matHazard);
    commsLever.position.set(-0.72, 1.35, L.wallD * 0.5 + 0.08);
    animGroup.add(commsLever);

    if (rightPierMesh) {
        mountSurfaceDecal('wall_sector_decal', rightPierMesh, wallStencilMat, [0.38, 0.19], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.42], conformToSurface: 'auto', parent: animGroup
        });
    }

    const tieOffsets = [[0.72, 0.86], [0.72, 1.64], [-0.72, 0.86], [-0.72, 2.18]];
    for (let i = 0; i < tieOffsets.length; i++) {
        const bolt = makeMesh(`concrete_tie_bolt_${i + 1}`, boltGeo, matDarkIron);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(tieOffsets[i][0], tieOffsets[i][1], L.wallD * 0.5 + 0.006);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 8. Standard Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_bunker_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}