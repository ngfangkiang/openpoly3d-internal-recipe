// Asset: factory_industrial_stairs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama | Role: Industrial Heavy Hazard

export const meta = {
    id: 'factory_industrial_stairs',
    name: 'Factory Industrial Stairs',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'industrial_catwalk'],
    sceneTags: ['factory', 'industrial', 'stairs', 'catwalk', 'steel', 'warehouse', 'modular', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'galvanized_steel', 'rust_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        stepCount: { type: 'integer', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasBeaconLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Factory Stairs',
            values: { colorway: 'safety_yellow', accentColor: '', riseHeight: 2.0, stepCount: 8, hasSafetyCage: true, hasBeaconLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Steps',
            values: { colorway: 'galvanized_steel', accentColor: '', riseHeight: 1.6, stepCount: 6, hasSafetyCage: false, hasBeaconLight: false, nightMode: false }
        },
        grand_max: {
            label: 'High Mezzanine Flight',
            values: { colorway: 'safety_yellow', accentColor: '', riseHeight: 2.4, stepCount: 10, hasSafetyCage: true, hasBeaconLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', riseHeight: 2.0, stepCount: 10, hasSafetyCage: true, hasBeaconLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Foundry Catwalk Flight',
            values: { colorway: 'rust_foundry', accentColor: '#00E5FF', riseHeight: 2.2, stepCount: 8, hasSafetyCage: true, hasBeaconLight: false, nightMode: false }
        }
    },
    relatedAssets: [
        'factory_steel_catwalk_2m',
        'warehouse_pallet_rack_2m',
        'factory_safety_barrier_gate',
        'industrial_cargo_lift_platform'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'rust_foundry'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 1.6, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, hasSafetyCage, hasBeaconLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: {
            steel: '#464E59',
            grate: '#6F7A87',
            hazard: '#E5A924',
            concrete: '#767D86',
            chrome: '#B8C4D0',
            beacon: '#FF9E2C'
        },
        galvanized_steel: {
            steel: '#687482',
            grate: '#434B56',
            hazard: '#E07A28',
            concrete: '#7B828C',
            chrome: '#C8D3DF',
            beacon: '#00E5FF'
        },
        rust_foundry: {
            steel: '#4B423D',
            grate: '#7C4B36',
            hazard: '#D4943A',
            concrete: '#666360',
            chrome: '#A6ADB5',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const runLen = 1.62;
    const landingD = 0.68;
    const zFront = 1.15;
    const zTopStart = zFront - runLen;
    const zRear = zTopStart - landingD;

    const L = strictLayout({
        tileW: 2.0,
        riseH: riseHeight,
        stepCount,
        runLen,
        landingD,
        zFront,
        zTopStart,
        zRear,
        totalD: zFront - zRear,
        stringerX: 0.86,
        stringerThick: 0.088,
        stringerDepth: 0.22,
        matingFlangeW: 0.10,
        matingFlangeX: 0.95,
        landingThick: 0.16,
        treadW: 1.66,
        railH: 0.94,
        rPost: 0.024,
        rRail: 0.020,
        rBolt: 0.015,
        rPipe: 0.018,
        rBeacon: 0.056,
        slopeRad: Math.atan2(riseHeight, runLen)
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matSteel = makeMat('mat_stair_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.84,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.riseH + L.railH]
    });
    const matGrate = makeMat('mat_stair_grate', 'secondary_trim', {
        color: pal.grate,
        roughness: 0.56,
        metalness: 0.42,
        hdrMetalness: 0.78,
        microKind: 'knurled_grip',
        weathering: 'subtle',
        aoYRange: [0, L.riseH]
    });
    const matHazard = makeMat('mat_stair_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.36,
        metalness: 0.16,
        weathering: 'subtle',
        aoYRange: [0, L.riseH + L.railH]
    });
    const matConcrete = makeMat('mat_stair_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, 0.35]
    });
    const matChrome = makeMat('mat_stair_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#D8ECFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_stair_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHazardMat = makeCanvasDecal('decal_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.75, 0);
            ctx.lineTo(x + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64);
        ctx.strokeStyle = '#E5A924';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.19, h * 0.20, w * 0.62, h * 0.60);
        ctx.fillStyle = '#F7F9FC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · WATCH STEP', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08 });

    const decalPlacardMat = makeCanvasDecal('decal_load_placard', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A924';
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(22, 22, w - 44, 58);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, 52, w - 56);
        ctx.fillStyle = '#EBF0F5';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX LOAD', w * 0.5, 128, w - 52);
        ctx.fillStyle = '#FFAE34';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('500 KG', w * 0.5, 178, w - 52);
        ctx.fillStyle = '#9BA5B4';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OSHA-2M CATWALK', w * 0.5, 224, w - 52);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_stair_steel) matByName.mat_stair_steel.color.set(p.steel);
        if (matByName.mat_stair_grate) matByName.mat_stair_grate.color.set(p.grate);
        if (matByName.mat_stair_hazard) matByName.mat_stair_hazard.color.set(p.hazard);
        if (matByName.mat_stair_concrete) matByName.mat_stair_concrete.color.set(p.concrete);
        if (matByName.mat_stair_chrome) matByName.mat_stair_chrome.color.set(p.chrome);
        if (matByName.mat_stair_beacon) {
            matByName.mat_stair_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_stair_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_stair_beacon, bHex, 1.65);
        }
    });

    // 1. Exact 2.000m Grid-Locked Floor Mating Curbs & Top Landing Mating Flanges (flatAxes: ['x'])
    const baseCurbGeo = makeRoundedBox(L.matingFlangeW, 0.08, L.totalD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const topFlangeGeo = makeRoundedBox(L.matingFlangeW, L.landingThick, L.landingD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const basePadGeo = makeRoundedBox(0.32, 0.06, 0.32, 0.012, 1, smoothVal);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`floor_mating_curb_${tag}`, baseCurbGeo, matConcrete));
        curb.position.set(sgn * L.matingFlangeX, 0.04, (L.zFront + L.zRear) * 0.5);
        animGroup.add(curb);

        const topFlange = markNamedPart(makeMesh(`landing_mating_flange_${tag}`, topFlangeGeo, matSteel));
        topFlange.position.set(sgn * L.matingFlangeX, L.riseH - L.landingThick * 0.5, L.zTopStart - L.landingD * 0.5);
        animGroup.add(topFlange);

        for (const [pi, pz] of [['front', L.zFront - 0.16], ['rear', L.zRear + 0.16]]) {
            const pad = makeMesh(`anchor_plate_${tag}_${pi}`, basePadGeo, matSteel);
            pad.position.set(sgn * L.stringerX, 0.03, pz);
            animGroup.add(pad);

            for (const [bx, bz] of [[-0.10, -0.10], [0.10, -0.10], [-0.10, 0.10], [0.10, 0.10]]) {
                const bolt = makeMesh(`anchor_bolt_${tag}_${pi}_${bx > 0 ? 1 : 0}_${bz > 0 ? 1 : 0}`, boltGeo, matChrome, false);
                bolt.position.set(sgn * L.stringerX + bx, 0.068, pz + bz);
                animGroup.add(bolt);
            }
        }
    }
    baseCurbGeo.dispose();
    topFlangeGeo.dispose();
    basePadGeo.dispose();

    // 2. Sculpted Inclined Steel I-Beam Stringers (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u -> +Z, v -> +Y)
    const strD = L.stringerDepth;
    const stringerPts = [
        [L.zFront, 0.02],
        [L.zFront, 0.24],
        [L.zTopStart + 0.06, L.riseH],
        [L.zRear + 0.02, L.riseH],
        [L.zRear + 0.02, L.riseH - L.landingThick - 0.04],
        [L.zTopStart - 0.04, L.riseH - L.landingThick - 0.04],
        [L.zFront - strD * 0.95, 0.02]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerThick, 0.010, {
        axis: 'x',
        cornerRadius: 0.012,
        bevelSegments: 2
    }));
    const stringerMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strMesh = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matSteel));
        strMesh.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(strMesh);
        stringerMeshes[tag] = strMesh;
    }
    stringerGeo.dispose();

    // 3. Top Landing Recessed Grating Deck & Fascia Beams
    const landingInnerW = L.tileW - L.matingFlangeW * 2 + 0.016;
    const landingDeck = markNamedPart(makeMesh(
        'top_landing_deck',
        makeRecessedPanel(landingInnerW, L.landingThick, L.landingD - 0.02, 0.06, 0.026, 0.010, { upAxis: '+y' }),
        matGrate
    ));
    landingDeck.position.set(0, L.riseH - L.landingThick * 0.5, L.zTopStart - L.landingD * 0.5);
    animGroup.add(landingDeck);

    const fasciaFront = markNamedPart(makeMesh(
        'landing_fascia_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.treadW + 0.04, L.landingThick + 0.02, 0.056, 0.010, 1, smoothVal)),
        matSteel
    ));
    fasciaFront.position.set(0, L.riseH - L.landingThick * 0.5, L.zTopStart + 0.012);
    animGroup.add(fasciaFront);

    const fasciaRear = markNamedPart(makeMesh(
        'landing_fascia_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.treadW + 0.04, L.landingThick + 0.02, 0.056, 0.010, 1, smoothVal)),
        matSteel
    ));
    fasciaRear.position.set(0, L.riseH - L.landingThick * 0.5, L.zRear + 0.028);
    animGroup.add(fasciaRear);

    mountSurfaceDecal('decal_front_hazard', fasciaFront, decalHazardMat, [1.24, 0.13], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_rear_hazard', fasciaRear, decalHazardMat, [1.24, 0.13], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Landing grating ribs (non-coplanar, embedded cleanly inside recessed top deck)
    const ribGeo = makeRoundedBox(landingInnerW - 0.14, 0.018, 0.032, 0.004, 1, smoothVal);
    for (let i = 0; i < 4; i++) {
        const rz = L.zTopStart - 0.14 - i * 0.13;
        const rib = makeMesh(`landing_grate_rib_${i + 1}`, ribGeo, matSteel, false);
        rib.position.set(0, L.riseH - 0.014, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Sculpted Industrial Stair Treads, Anti-Slip Safety Nosings & Optional Step LEDs
    const treadDepth = Math.min(0.26, (L.runLen / L.stepCount) * 1.16);
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, 0.046, treadDepth, 0.009, 1, smoothVal));
    const nosingGeo = makeRoundedBox(L.treadW - 0.06, 0.022, 0.026, 0.005, 1, smoothVal);
    const riserBarGeo = makeRoundedBox(L.treadW - 0.04, 0.036, 0.024, 0.004, 1, smoothVal);
    const stepLedGeo = makeRoundedBox(0.020, 0.024, 0.080, 0.004, 1, smoothVal);

    for (let i = 0; i < L.stepCount; i++) {
        const frac = (i + 0.5) / L.stepCount;
        const ty = frac * (L.riseH - 0.08) + 0.06;
        const tz = L.zFront - 0.08 - frac * (L.runLen - 0.08);

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matGrate);
        tread.position.set(0, ty, tz);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matHazard, false);
        nosing.position.set(0, ty + 0.016, tz + treadDepth * 0.5 + 0.006);
        animGroup.add(nosing);

        const underBar = makeMesh(`stair_stiffener_${i + 1}`, riserBarGeo, matSteel, false);
        underBar.position.set(0, ty - 0.036, tz - treadDepth * 0.25);
        animGroup.add(underBar);

        if (hasBeaconLight && i % 2 === 0) {
            const led = makeMesh(`step_led_${i + 1}`, stepLedGeo, matBeacon, false);
            led.position.set(L.stringerX - L.stringerThick * 0.5 - 0.014, ty + 0.045, tz);
            animGroup.add(led);
        }
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    riserBarGeo.dispose();
    stepLedGeo.dispose();

    // 5. Rear Heavy H-Columns, Mid-Flight Stanchions & Offset Under-Stair Cross-Bracing
    const colH = L.riseH - L.landingThick;
    const rearColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, colH + 0.04, 0.11, 0.012, 1, smoothVal));
    const midColH = L.riseH * 0.44;
    const midColGeo = makeRoundedBox(0.084, midColH + 0.04, 0.084, 0.010, 1, smoothVal);
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.22, 0], [0, -0.22]], 0.036, 0.005, { axis: 'x', cornerRadius: 0.006 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`rear_support_column_${tag}`, rearColGeo, matSteel));
        col.position.set(sgn * L.stringerX, colH * 0.5 + 0.02, L.zRear + 0.16);
        animGroup.add(col);

        const midCol = makeMesh(`mid_support_column_${tag}`, midColGeo, matSteel);
        midCol.position.set(sgn * L.stringerX, midColH * 0.5 + 0.02, L.zFront - L.runLen * 0.52);
        animGroup.add(midCol);

        const gusset = makeMesh(`column_gusset_${tag}`, gussetGeo, matHazard, false);
        gusset.position.set(sgn * L.stringerX, colH + 0.02, L.zRear + 0.21);
        animGroup.add(gusset);
    }
    rearColGeo.dispose();
    midColGeo.dispose();
    gussetGeo.dispose();

    // Cross-bracing under rear landing (offset in Z by +/-0.022m to guarantee zero coplanar Z-fighting)
    const braceTopY = colH - 0.10;
    const braceBotY = 0.16;
    const braceZ = L.zRear + 0.16;
    makeStrutBetween(
        'rear_xbrace_a',
        [-L.stringerX + 0.04, braceBotY, braceZ + 0.022],
        [L.stringerX - 0.04, braceTopY, braceZ + 0.022],
        0.022,
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'rear_xbrace_b',
        [L.stringerX - 0.04, braceBotY, braceZ - 0.022],
        [-L.stringerX + 0.04, braceTopY, braceZ - 0.022],
        0.022,
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    const xHub = markNamedPart(makeMesh('rear_xbrace_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.082, 0.012, 1, smoothVal)), matChrome));
    xHub.position.set(0, (braceBotY + braceTopY) * 0.5, braceZ);
    animGroup.add(xHub);

    // Horizontal tie beam between rear columns (adds strong back_34 structural massing)
    const rearTie = makeMesh('rear_tie_beam', makeRoundedBox(L.stringerX * 2 - 0.06, 0.08, 0.072, 0.010, 1, smoothVal), matSteel);
    rearTie.position.set(0, 0.14, braceZ);
    animGroup.add(rearTie);

    // 6. Tubular Safety Handrails, Stanchions & Optional Safety Cage Kickplates / Guard Panels
    const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.railH + 0.04, 10);
    const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.65, L.rPost * 1.75, 0.06, 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.stringerX;
        const postAnchors = [
            [L.zFront - 0.06, 0.16],
            [L.zFront - L.runLen * 0.5, L.riseH * 0.52],
            [L.zTopStart + 0.02, L.riseH],
            [L.zRear + 0.08, L.riseH]
        ];

        for (let pi = 0; pi < postAnchors.length; pi++) {
            const [pz, py] = postAnchors[pi];
            const post = makeMesh(`handrail_post_${tag}_${pi + 1}`, postGeo, matHazard);
            post.position.set(px, py + L.railH * 0.5 - 0.02, pz);
            animGroup.add(post);

            const collar = makeMesh(`handrail_collar_${tag}_${pi + 1}`, collarGeo, matChrome, false);
            collar.position.set(px, py + 0.02, pz);
            animGroup.add(collar);
        }

        const topRailPts = [
            [px, 0.16 + L.railH, L.zFront - 0.06],
            [px, L.riseH * 0.52 + L.railH, L.zFront - L.runLen * 0.5],
            [px, L.riseH + L.railH, L.zTopStart + 0.02],
            [px, L.riseH + L.railH, L.zRear + 0.08]
        ];
        const topRail = markNamedPart(makeMesh(
            `handrail_top_${tag}`,
            makeTaperedTube(topRailPts, L.rRail, 20, 10, { capEnds: true }),
            matHazard
        ));
        animGroup.add(topRail);

        const midRailPts = topRailPts.map(([rx, ry, rz]) => [rx, ry - L.railH * 0.44, rz]);
        const midRail = makeMesh(
            `handrail_mid_${tag}`,
            makeTaperedTube(midRailPts, L.rRail * 0.78, 20, 8, { capEnds: true }),
            matChrome
        );
        animGroup.add(midRail);

        if (hasSafetyCage) {
            const kickplate = markNamedPart(makeMesh(
                `landing_kickplate_${tag}`,
                makeRoundedBox(0.028, 0.14, L.landingD - 0.06, 0.006, 1, smoothVal),
                matHazard
            ));
            kickplate.position.set(px, L.riseH + 0.07, L.zTopStart - L.landingD * 0.5);
            animGroup.add(kickplate);

            const guardPanel = makeMesh(
                `landing_guard_panel_${tag}`,
                makeRecessedPanel(0.032, 0.34, L.landingD - 0.14, 0.04, 0.012, 0.005, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matSteel
            );
            guardPanel.position.set(px, L.riseH + 0.36, L.zTopStart - L.landingD * 0.5);
            animGroup.add(guardPanel);

            // Entry floor safety bollards framing bottom step
            const bollardGeo = makeLatheProfile([
                [0, 0], [0.065, 0], [0.065, 0.04], [0.044, 0.06], [0.044, 0.34], [0.034, 0.38], [0, 0.38]
            ], 12);
            const bollard = makeMesh(`entry_bollard_${tag}`, bollardGeo, matHazard);
            bollard.position.set(sgn * (L.stringerX - 0.02), 0.04, L.zFront - 0.06);
            animGroup.add(bollard);
            bollardGeo.dispose();
        }
    }
    postGeo.dispose();
    collarGeo.dispose();

    // 7. Hero Asymmetry: Right-Side Electrical Breaker Box, Conduit Pipe & Load-Rating Sign Plate
    const signPlate = markNamedPart(makeMesh(
        'load_rating_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.34, 0.34, 0.006, 1, smoothVal)),
        matSteel
    ));
    signPlate.position.set(-L.stringerX - L.stringerThick * 0.5 - 0.014, L.riseH * 0.62, L.zTopStart - 0.24);
    animGroup.add(signPlate);
    mountSurfaceDecal('decal_load_placard', signPlate, decalPlacardMat, [0.30, 0.30], {
        face: '-x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    if (hasSafetyCage) {
        const breakerBox = markNamedPart(makeMesh(
            'industrial_breaker_box',
            makeRecessedPanel(0.24, 0.34, 0.14, 0.032, 0.036, 0.008, { upAxis: '-z' }),
            matSteel
        ));
        breakerBox.position.set(-L.stringerX + 0.18, L.riseH * 0.58, L.zRear + 0.14);
        animGroup.add(breakerBox);

        const breakerLatch = makeMesh('breaker_latch_handle', makeRoundedBox(0.032, 0.09, 0.032, 0.006, 1, smoothVal), matHazard, false);
        breakerLatch.position.set(-L.stringerX + 0.25, L.riseH * 0.58, L.zRear + 0.072);
        animGroup.add(breakerLatch);

        const conduitPts = [
            [-L.stringerX + 0.18, 0.06, L.zRear + 0.16],
            [-L.stringerX + 0.18, L.riseH * 0.58, L.zRear + 0.16],
            [-L.stringerX + 0.18, L.riseH - 0.14, L.zRear + 0.16],
            [L.stringerX - 0.06, L.riseH - 0.14, L.zRear + 0.16]
        ];
        const conduit = markNamedPart(makeMesh(
            'industrial_conduit_pipe',
            makeTaperedTube(conduitPts, L.rPipe, 18, 8, { capEnds: true }),
            matChrome
        ));
        animGroup.add(conduit);
    }

    // 8. Optional Industrial Warning Strobe Beacon (Front-Right Handrail Post)
    if (hasBeaconLight) {
        const bx = -L.stringerX;
        const by = 0.16 + L.railH + 0.02;
        const bz = L.zFront - 0.06;

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.04], [L.rBeacon * 0.92, 0.06], [0, 0.06]
        ], 14);
        const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matSteel));
        beaconBase.position.set(bx, by, bz);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.42, L.rBeacon * 0.48, 0.078, 10);
        const beaconCore = markNamedPart(makeMesh('warning_beacon_core', coreGeo, matBeacon, false));
        beaconCore.position.set(bx, by + 0.095, bz);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 0.86, 0], [L.rBeacon * 0.86, 0.085], [L.rBeacon * 0.62, 0.125], [0, 0.135]
        ], 16);
        const beaconDome = markNamedPart(makeMesh('warning_beacon_dome', domeGeo, matGlass, false));
        beaconDome.position.set(bx, by + 0.052, bz);
        animGroup.add(beaconDome);
        domeGeo.dispose();
    }

    boltGeo.dispose();

    // 9. Standard 2m Modular Sockets & Analytical Physics Colliders (incl. OBB sloped ramp)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'industrial_catwalk'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'industrial_catwalk'] });
    addSocket('front_entry', animGroup, [0, 0, L.zFront], [0, 0, 0], { accepts: ['modular_wall', 'industrial_catwalk'] });
    addSocket('top_stack', animGroup, [0, L.riseH, L.zRear], [0, Math.PI, 0], { accepts: ['modular_wall', 'industrial_catwalk'] });

    const rampLen = Math.hypot(L.runLen, L.riseH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH * 0.5 - 0.04, (L.zFront + L.zTopStart) * 0.5],
        rot: [L.slopeRad, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_top_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH - L.landingThick * 0.5, L.zTopStart - L.landingD * 0.5],
        halfExtents: [L.tileW * 0.5, L.landingThick * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, colH * 0.5, L.zRear + 0.16],
        halfExtents: [L.tileW * 0.48, colH * 0.5, 0.14],
        layer: 'architecture'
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