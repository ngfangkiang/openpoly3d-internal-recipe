// Asset: retro_urban_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'retro_urban_scooter',
    name: 'Retro Urban Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_storage'],
    sceneTags: ['vehicle', 'scooter', 'motorcycle', 'urban', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_vespa', options: ['mint_vespa', 'roma_crimson', 'espresso_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        hasRearTopBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Commuter', values: { colorway: 'mint_vespa', accentColor: '', wheelbaseRatio: 1.0, hasWindscreen: true, hasRearTopBox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cafe Naked', values: { colorway: 'roma_crimson', accentColor: '', wheelbaseRatio: 0.9, hasWindscreen: false, hasRearTopBox: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer', values: { colorway: 'mint_vespa', accentColor: '', wheelbaseRatio: 1.15, hasWindscreen: true, hasRearTopBox: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Courier', values: { colorway: 'espresso_cream', accentColor: '#00E5FF', wheelbaseRatio: 1.05, hasWindscreen: true, hasRearTopBox: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Espresso Classic', values: { colorway: 'espresso_cream', accentColor: '#FF9E2C', wheelbaseRatio: 1.0, hasWindscreen: false, hasRearTopBox: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_delivery_helmet', 'city_charging_bollard', 'retro_cafe_awning', 'courier_messenger_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_vespa', 'roma_crimson', 'espresso_cream'], 'mint_vespa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseRatio = clamp(options.wheelbaseRatio, 0.9, 1.15, 1.0);
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const hasRearTopBox = options.hasRearTopBox !== undefined ? Boolean(options.hasRearTopBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseRatio, hasWindscreen, hasRearTopBox, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_vespa: { body: '#78C6B2', trim: '#2B313B', seat: '#8C5332', piping: '#FFF6E5', rim: '#D2DBE4', caliper: '#D94848', light: '#FFF4D2' },
        roma_crimson: { body: '#C93B4B', trim: '#252932', seat: '#3D2B24', piping: '#E6D3B3', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FFF0C2' },
        espresso_cream: { body: '#EFE5D1', trim: '#3A2E28', seat: '#6B3E26', piping: '#D4A24C', rim: '#C8D0D8', caliper: '#D96B27', light: '#FFE4A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_vespa;
    const lightHex = resolveHex(accentColor, pal.light);

    const wb = 1.24 * wheelbaseRatio * S;
    const L = strictLayout({
        S,
        wheelbase: wb,
        rWheel: 0.26 * S,
        tireW: 0.13 * S,
        frontAxleZ: wb * 0.5,
        rearAxleZ: -wb * 0.5,
        deckY: 0.27 * S,
        deckLen: wb * 0.44,
        deckW: 0.44 * S,
        steerHeadZ: wb * 0.5 - 0.13 * S,
        steerHeadY: 0.94 * S,
        handlebarY: 1.02 * S,
        handlebarHalfW: 0.36 * S,
        rHeadlight: 0.088 * S,
        rSpeedo: 0.056 * S,
        rMirror: 0.054 * S,
        seatBaseY: 0.68 * S,
        seatY: 0.78 * S,
        seatFrontZ: -0.04 * S,
        seatCenterZ: -0.34 * S,
        seatLen: 0.66 * S,
        seatW: 0.32 * S,
        bodyHalfW: 0.25 * S,
        rearRackZ: -wb * 0.5 - 0.19 * S,
        rearRackY: 0.72 * S,
        topBoxW: 0.36 * S,
        topBoxH: 0.24 * S,
        topBoxD: 0.32 * S,
        topBoxLidY: 0.91 * S,
        topBoxRearZ: -wb * 0.5 - 0.34 * S,
        cargoSlotY: hasRearTopBox ? 1.02 * S : 0.76 * S
    });

    // Materials (5-Tier PBR Roughness Ladder + Radial Wheel AO)
    const matBody = makeMat('mat_scooter_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.82 });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matSeat = makeMat('mat_scooter_seat', 'cloth_accent', { color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matPiping = makeMat('mat_scooter_piping', 'cloth_accent', { color: pal.piping, roughness: 0.64, metalness: 0.02 });
    const matChrome = makeMat('mat_scooter_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matAlloy = makeMat('mat_scooter_alloy', 'metal_hardware', { color: '#9BA5B2', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrip = makeMat('mat_scooter_grip', 'secondary_trim', { color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_scooter_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_scooter_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_scooter_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_scooter_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', { color: '#B8E4F8', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matMirrorGlass = makeMat('mat_scooter_mirror', 'glass_clear', { color: '#DCEEF8', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92 });
    const matHeadlight = makeMat('mat_scooter_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_scooter_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_scooter_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.15, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    // Procedural Canvas Decals (Speedometer, Front Crest, Rear License Plate)
    const matSpeedoDecal = makeCanvasDecal('decal_speedo_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF7E8';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2B313B'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2B313B';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r * 0.70), cy + Math.sin(ang) * (r * 0.70));
            ctx.lineTo(cx + Math.cos(ang) * (r * 0.86), cy + Math.sin(ang) * (r * 0.86));
            ctx.stroke();
        }
        ctx.fillStyle = '#2B313B'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + r * 0.46, w * 0.55);
        ctx.strokeStyle = '#C93B4B'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.45, cy - r * 0.42); ctx.stroke();
        ctx.fillStyle = '#2B313B'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.65
    });

    const matCrestDecal = makeCanvasDecal('decal_front_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#252932';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r - 8, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#D4A24C'; ctx.font = 'bold 74px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('R', cx, cy + 4, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.35 });

    const matPlateDecal = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F5EE'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252932'; ctx.lineWidth = 14; ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6'; ctx.fillRect(16, 16, w - 32, h * 0.24);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 42px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('URBAN', w * 0.5, h * 0.22, w * 0.8);
        ctx.fillStyle = '#1E222A'; ctx.font = 'bold 104px monospace'; ctx.textAlign = 'center';
        ctx.fillText('SC-206', w * 0.5, h * 0.78, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_vespa;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_scooter_trim) matByName.mat_scooter_trim.color.set(p.trim);
        if (matByName.mat_scooter_seat) matByName.mat_scooter_seat.color.set(p.seat);
        if (matByName.mat_scooter_piping) matByName.mat_scooter_piping.color.set(p.piping);
        if (matByName.mat_scooter_rim) matByName.mat_scooter_rim.color.set(p.rim);
        if (matByName.mat_scooter_caliper) matByName.mat_scooter_caliper.color.set(p.caliper);
        if (matByName.mat_scooter_headlight) {
            matByName.mat_scooter_headlight.color.set(lx);
            setDayEmissive(matByName.mat_scooter_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_scooter_headlight, lx, 1.6);
        }
    });

    // Single-Root Kinematic Hierarchy: anim_root -> chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-14, 14] }
    }));

    // 1. Floorboard Deck, Anti-Slip Strips & Center Tunnel
    const deckZ = 0.10 * S;
    const deck = markNamedPart(makeMesh('scooter_floorboard', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.068 * S, L.deckLen, 0.022 * S, 2, 2.5)), matBody));
    deck.position.set(0, L.deckY, deckZ);
    chassisPivot.add(deck);

    const underKeel = makeMesh('underbody_keel', makeRoundedBox(L.deckW * 0.72, 0.055 * S, L.deckLen * 0.94, 0.018 * S, 2, 2.4), matTrim);
    underKeel.position.set(0, L.deckY - 0.042 * S, deckZ - 0.02 * S);
    chassisPivot.add(underKeel);

    const tunnel = makeMesh('center_tunnel_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, L.deckLen * 0.92, 0.024 * S, 2, 2.4)), matBody);
    tunnel.position.set(0, L.deckY + 0.052 * S, deckZ);
    chassisPivot.add(tunnel);

    for (const xOff of [-0.14 * S, -0.095 * S, 0.095 * S, 0.14 * S]) {
        const strip = makeMesh(`floor_strip_${xOff > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xOff) * 100)}`, makeRoundedBox(0.024 * S, 0.014 * S, L.deckLen * 0.76, 0.005 * S, 1, 2.4), matTrim);
        strip.position.set(xOff, L.deckY + 0.038 * S, deckZ);
        chassisPivot.add(strip);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railGeo = makeTaperedTube([
            [sgn * (L.deckW * 0.50), L.deckY + 0.012 * S, deckZ - L.deckLen * 0.44],
            [sgn * (L.deckW * 0.51), L.deckY + 0.012 * S, deckZ + L.deckLen * 0.40],
            [sgn * (L.deckW * 0.44), L.deckY + 0.12 * S, L.steerHeadZ + 0.05 * S]
        ], 0.011 * S, 12, 8);
        chassisPivot.add(makeMesh(`deck_chrome_rail_${tag}`, railGeo, matChrome));
    }

    // 2. Sculpted Front Leg Shield (Apron), Classic Horn Tie & Inner Glovebox
    const apronPts = [
        [0, L.deckY + 0.01 * S, deckZ + L.deckLen * 0.40],
        [0, L.deckY + 0.24 * S, L.steerHeadZ + 0.08 * S],
        [0, L.deckY + 0.48 * S, L.steerHeadZ + 0.045 * S],
        [0, L.steerHeadY - 0.04 * S, L.steerHeadZ + 0.01 * S]
    ];
    const apronGeo = makeLoftSurface(apronPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.23 * S, scaleY: 0.065 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.245 * S, scaleY: 0.060 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.215 * S, scaleY: 0.054 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.145 * S, scaleY: 0.050 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const legShield = markNamedPart(makeMesh('front_leg_shield', bakeConvexEdgeHighlight(apronGeo), matBody));
    chassisPivot.add(legShield);

    const hornTieGeo = makeLoftSurface([
        [0, L.deckY + 0.24 * S, L.steerHeadZ + 0.128 * S],
        [0, L.deckY + 0.48 * S, L.steerHeadZ + 0.095 * S],
        [0, L.steerHeadY - 0.06 * S, L.steerHeadZ + 0.056 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.032 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.028 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const hornTie = makeMesh('front_horn_tie', bakeConvexEdgeHighlight(hornTieGeo), matBody);
    chassisPivot.add(hornTie);

    const crestPlate = makeMesh('front_crest_badge_base', makeRoundedBox(0.054 * S, 0.054 * S, 0.016 * S, 0.008 * S, 1, 2.6), matChrome);
    crestPlate.position.set(0, L.steerHeadY - 0.14 * S, L.steerHeadZ + 0.072 * S);
    crestPlate.rotation.x = -0.15;
    chassisPivot.add(crestPlate);
    mountSurfaceDecal('front_crest_decal', crestPlate, matCrestDecal, [0.044 * S, 0.044 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    for (let i = 0; i < 3; i++) {
        const slit = makeMesh(`horn_louver_${i + 1}`, makeRoundedBox(0.052 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4), matChrome);
        slit.position.set(0, L.deckY + (0.31 + i * 0.028) * S, L.steerHeadZ + (0.132 - i * 0.005) * S);
        slit.rotation.x = -0.14;
        chassisPivot.add(slit);
    }

    const glovebox = makeMesh('inner_glovebox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.11 * S, 0.024 * S, 2, 2.5)), matBody);
    glovebox.position.set(0, L.deckY + 0.36 * S, L.steerHeadZ - 0.02 * S);
    glovebox.rotation.x = -0.12;
    const gloveLatch = makeMesh('glovebox_latch', makeRoundedBox(0.045 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4), matChrome);
    gloveLatch.position.set(0, L.deckY + 0.43 * S, L.steerHeadZ - 0.078 * S);
    const bagHook = makeMesh('apron_bag_hook', makeRoundedBox(0.026 * S, 0.042 * S, 0.032 * S, 0.007 * S, 1, 2.4), matTrim);
    bagHook.position.set(0, L.deckY + 0.51 * S, L.steerHeadZ - 0.045 * S);
    chassisPivot.add(glovebox, gloveLatch, bagHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fBlink = makeMesh(`front_blinker_${tag}`, makeRoundedBox(0.048 * S, 0.072 * S, 0.028 * S, 0.012 * S, 2, 2.6), matAmber, false);
        fBlink.position.set(sgn * 0.165 * S, L.deckY + 0.44 * S, L.steerHeadZ + 0.082 * S);
        fBlink.rotation.set(-0.14, sgn * 0.22, 0);
        chassisPivot.add(fBlink);
    }

    // 3. Rear Monocoque Frame, Recessed Under-Seat Tub & Iconic Teardrop Side Cowls
    const rearCore = markNamedPart(makeMesh('rear_monocoque_core', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.36 * S, 0.72 * S, 0.045 * S, 2, 2.4)), matBody));
    rearCore.position.set(0, L.deckY + 0.24 * S, -0.34 * S);
    chassisPivot.add(rearCore);

    const underSeatTub = makeMesh('underseat_storage_tub', makeRecessedPanel(0.25 * S, 0.065 * S, 0.52 * S, 0.022 * S, 0.048 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    underSeatTub.position.set(0, L.seatBaseY - 0.025 * S, L.seatCenterZ);
    chassisPivot.add(underSeatTub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowlGeo = makeLoftSurface([
            [sgn * 0.135 * S, L.deckY + 0.22 * S, -0.02 * S],
            [sgn * 0.185 * S, L.deckY + 0.26 * S, -0.26 * S],
            [sgn * 0.195 * S, L.deckY + 0.26 * S, -0.52 * S],
            [sgn * 0.125 * S, L.deckY + 0.25 * S, -0.74 * S],
            [sgn * 0.055 * S, L.deckY + 0.25 * S, -0.84 * S]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.075 * S, scaleY: 0.125 * S },
            { t: 0.30, profile: 'circle', scaleX: 0.105 * S, scaleY: 0.168 * S },
            { t: 0.62, profile: 'circle', scaleX: 0.100 * S, scaleY: 0.158 * S },
            { t: 0.88, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.118 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.075 * S }
        ], { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const cowl = markNamedPart(makeMesh(`side_cowl_${tag}`, bakeConvexEdgeHighlight(cowlGeo), matBody));
        chassisPivot.add(cowl);

        const trimRibbon = makeTaperedTube([
            [sgn * 0.215 * S, L.deckY + 0.26 * S, -0.10 * S],
            [sgn * 0.285 * S, L.deckY + 0.27 * S, -0.38 * S],
            [sgn * 0.245 * S, L.deckY + 0.27 * S, -0.66 * S]
        ], 0.010 * S, 12, 8);
        chassisPivot.add(makeMesh(`cowl_chrome_strip_${tag}`, trimRibbon, matChrome));

        const peg = makeMesh(`passenger_footpeg_${tag}`, makeRoundedBox(0.085 * S, 0.024 * S, 0.034 * S, 0.008 * S, 1, 2.4), matGrip);
        peg.position.set(sgn * 0.215 * S, L.deckY + 0.05 * S, -0.18 * S);
        chassisPivot.add(peg);
    }

    // Asymmetric Right-Side Engine Cooling Louvers (on -X cowl)
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`engine_cowl_louver_${i + 1}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.4), matTrim);
        fin.position.set(-0.282 * S, L.deckY + (0.20 + i * 0.028) * S, -0.44 * S);
        chassisPivot.add(fin);
    }

    // 4. Rear Tail Skirt, License Plate, Tail Light & Rear Blinkers
    const tailZ = -0.84 * S;
    const rearSkirt = makeMesh('rear_fender_skirt', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.065 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearSkirt.position.set(0, L.deckY + 0.07 * S, tailZ - 0.05 * S);
    rearSkirt.rotation.x = 0.24;
    chassisPivot.add(rearSkirt);

    const licensePlate = makeMesh('rear_license_plate', makeRoundedBox(0.185 * S, 0.105 * S, 0.014 * S, 0.004 * S, 1, 2.4), matChrome);
    licensePlate.position.set(0, L.deckY + 0.06 * S, tailZ - 0.095 * S);
    licensePlate.rotation.x = 0.24;
    chassisPivot.add(licensePlate);
    mountSurfaceDecal('rear_plate_decal', licensePlate, matPlateDecal, [0.172 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.0045 });

    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.145 * S, 0.088 * S, 0.055 * S, 0.016 * S, 0.024 * S, 0.008 * S), matChrome);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.deckY + 0.30 * S, tailZ - 0.025 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.112 * S, 0.058 * S, 0.024 * S, 0.012 * S, 2, 2.6), matTailLight, false);
    tlLens.position.set(0, L.deckY + 0.30 * S, tailZ - 0.050 * S);
    chassisPivot.add(tlBezel, tlLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rBlink = makeMesh(`rear_blinker_${tag}`, makeRoundedBox(0.044 * S, 0.058 * S, 0.032 * S, 0.012 * S, 2, 2.6), matAmber, false);
        rBlink.position.set(sgn * 0.135 * S, L.deckY + 0.25 * S, tailZ - 0.015 * S);
        rBlink.rotation.y = -sgn * 0.35;
        chassisPivot.add(rBlink);
    }

    // 5. Rear Wheel, Asymmetric CVT Swingarm (+X), Shock & Chrome Exhaust (-X)
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', wheelRPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // Left-Side (+X) CVT Engine Case & Rear Shock
    makeStrutBetween('cvt_swingarm_bridge', [0.095 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.36 * S], [0.095 * S, L.rWheel, L.rearAxleZ], [0.048 * S, 0.036 * S], matAlloy, { parent: chassisPivot, embed: 0.025 * S });
    const cvtCover = makeMesh('cvt_transmission_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.38 * S, 0.024 * S, 2, 2.5)), matAlloy);
    cvtCover.position.set(0.115 * S, L.rWheel + 0.015 * S, L.rearAxleZ + 0.16 * S);
    const kickLever = makeMesh('kickstarter_lever', makeRoundedBox(0.022 * S, 0.026 * S, 0.14 * S, 0.006 * S, 1, 2.4), matChrome);
    kickLever.position.set(0.158 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.08 * S);
    chassisPivot.add(cvtCover, kickLever);

    makeStrutBetween('rear_shock_damper', [0.105 * S, L.rWheel + 0.03 * S, L.rearAxleZ + 0.02 * S], [0.105 * S, L.deckY + 0.24 * S, L.rearAxleZ + 0.12 * S], 0.016 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('rear_shock_coil', [0.105 * S, L.rWheel + 0.08 * S, L.rearAxleZ + 0.04 * S], [0.105 * S, L.deckY + 0.19 * S, L.rearAxleZ + 0.10 * S], 0.030 * S, matCaliper, { parent: chassisPivot, embed: 0.01 * S });
    makeStrutBetween('rear_axle_stub', [-0.08 * S, L.rWheel, L.rearAxleZ], [0.105 * S, L.rWheel, L.rearAxleZ], 0.022 * S, matAlloy, { parent: chassisPivot, embed: 0.015 * S });

    // Right-Side (-X) Chrome Exhaust Header & Watertight Lathe Muffler
    const exhaustHeader = makeTaperedTube([
        [-0.04 * S, L.deckY - 0.02 * S, L.rearAxleZ + 0.38 * S],
        [-0.125 * S, L.rWheel - 0.04 * S, L.rearAxleZ + 0.26 * S],
        [-0.145 * S, L.rWheel - 0.01 * S, L.rearAxleZ + 0.12 * S]
    ], 0.022 * S, 12, 8);
    chassisPivot.add(makeMesh('exhaust_header_pipe', exhaustHeader, matAlloy));

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0.015 * S], [0.052 * S, 0.06 * S], [0.054 * S, 0.34 * S],
        [0.036 * S, 0.38 * S], [0.024 * S, 0.42 * S], [0, 0.42 * S]
    ], 14);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_can', mufflerGeo, matChrome));
    muffler.position.set(-0.145 * S, L.rWheel + 0.01 * S, L.rearAxleZ + 0.14 * S);
    muffler.rotation.x = 0.12;
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    const heatShield = makeMesh('muffler_heatshield', makeRoundedBox(0.018 * S, 0.068 * S, 0.24 * S, 0.008 * S, 1, 2.4), matTrim);
    heatShield.position.set(-0.195 * S, L.rWheel + 0.032 * S, L.rearAxleZ - 0.04 * S);
    heatShield.rotation.x = 0.12;
    chassisPivot.add(heatShield);

    // Left-Side (+X) Articulated Kickstand
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.15 * S, L.deckY - 0.04 * S, -0.06 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [-55, 0] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.22, 0, 0.18] });
    const kickLeg = makeMesh('kickstand_leg', makeRoundedBox(0.020 * S, 0.22 * S, 0.022 * S, 0.006 * S, 1, 2.4), matChrome);
    kickLeg.position.set(0.02 * S, -0.105 * S, -0.03 * S);
    const kickFoot = makeMesh('kickstand_foot', makeRoundedBox(0.046 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.4), matTrim);
    kickFoot.position.set(0.03 * S, -0.21 * S, -0.05 * S);
    kickstandOffset.add(kickLeg, kickFoot);

    // 6. Hinged Quilted Leather Seat (`seat_pivot`) & Chrome Grab Rail
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_pivot', chassisPivot, [0, L.seatBaseY, L.seatFrontZ], {
        role: 'seat_hinge', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const seatZLocal = L.seatCenterZ - L.seatFrontZ;
    const seatPan = makeMesh('seat_base_pan', makeRoundedBox(L.seatW * 0.92, 0.042 * S, L.seatLen * 0.94, 0.016 * S, 2, 2.4), matTrim);
    seatPan.position.set(0, 0.02 * S, seatZLocal);
    const seatCushion = markNamedPart(makeMesh('seat_leather_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.115 * S, L.seatLen, 0.048 * S, 2, 2.3)), matSeat));
    seatCushion.position.set(0, 0.088 * S, seatZLocal);
    const seatPillion = makeMesh('seat_pillion_step', makeRoundedBox(L.seatW * 0.96, 0.048 * S, L.seatLen * 0.44, 0.022 * S, 2, 2.4), matSeat);
    seatPillion.position.set(0, 0.138 * S, seatZLocal - L.seatLen * 0.24);
    const seatStrap = makeMesh('seat_grab_strap', makeRoundedBox(L.seatW + 0.012 * S, 0.024 * S, 0.038 * S, 0.008 * S, 1, 2.4), matPiping);
    seatStrap.position.set(0, 0.125 * S, seatZLocal - 0.02 * S);
    seatPivot.add(seatPan, seatCushion, seatPillion, seatStrap);

    const grabRailGeo = makeTaperedTube([
        [0.145 * S, L.seatBaseY + 0.03 * S, -0.58 * S],
        [0.148 * S, L.seatBaseY + 0.075 * S, -0.74 * S],
        [0, L.seatBaseY + 0.085 * S, -0.79 * S],
        [-0.148 * S, L.seatBaseY + 0.075 * S, -0.74 * S],
        [-0.145 * S, L.seatBaseY + 0.03 * S, -0.58 * S]
    ], 0.013 * S, 16, 8);
    chassisPivot.add(makeMesh('rear_chrome_grab_rail', grabRailGeo, matChrome));

    // 7. Optional Rear Luggage Rack & Lockable Top Box (`hasRearTopBox`)
    if (hasRearTopBox) {
        const rackPlate = makeMesh('luggage_rack_plate', makeRoundedBox(0.28 * S, 0.022 * S, 0.26 * S, 0.008 * S, 1, 2.4), matChrome);
        rackPlate.position.set(0, L.rearRackY, L.rearRackZ);
        chassisPivot.add(rackPlate);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.11 * S, L.deckY + 0.34 * S, -0.68 * S], [sgn * 0.11 * S, L.rearRackY, L.rearRackZ - 0.06 * S], 0.012 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
        }

        const boxBase = markNamedPart(makeMesh('topbox_lower_case', makeRecessedPanel(L.topBoxW, L.topBoxH * 0.68, L.topBoxD, 0.026 * S, L.topBoxH * 0.45, 0.018 * S, { upAxis: '+y' }), matBody));
        boxBase.position.set(0, L.rearRackY + L.topBoxH * 0.38, L.rearRackZ - 0.02 * S);
        const boxReflector = makeMesh('topbox_rear_reflector', makeRoundedBox(L.topBoxW * 0.62, 0.032 * S, 0.018 * S, 0.008 * S, 1, 2.4), matTailLight, false);
        boxReflector.position.set(0, L.rearRackY + L.topBoxH * 0.44, L.rearRackZ - L.topBoxD * 0.5 - 0.022 * S);
        const backrestPad = makeMesh('topbox_passenger_backrest', makeRoundedBox(L.topBoxW * 0.66, 0.11 * S, 0.042 * S, 0.018 * S, 2, 2.4), matSeat);
        backrestPad.position.set(0, L.rearRackY + L.topBoxH * 0.52, L.rearRackZ + L.topBoxD * 0.5 - 0.005 * S);
        chassisPivot.add(boxBase, boxReflector, backrestPad);

        const topBoxLidPivot = markNamedPart(mountPivotAtLocal('topbox_lid_pivot', chassisPivot, [0, L.topBoxLidY, L.topBoxRearZ], {
            role: 'lid_hinge', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        const lidShell = makeMesh('topbox_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.topBoxW + 0.012 * S, L.topBoxH * 0.36, L.topBoxD + 0.012 * S, 0.034 * S, 2, 2.4)), matBody);
        lidShell.position.set(0, L.topBoxH * 0.14, L.topBoxD * 0.5 - 0.01 * S);
        const lidClasp = makeMesh('topbox_chrome_clasp', makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.007 * S, 1, 2.4), matChrome);
        lidClasp.position.set(0, 0.008 * S, 0.002 * S);
        topBoxLidPivot.add(lidShell, lidClasp);
    }

    // 8. Steering Column, Front Fork, Front Fender, Wheel, Handlebars, Headlight & Windscreen
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.steerHeadY, L.steerHeadZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const localWheelY = L.rWheel - L.steerHeadY;
    const localWheelZ = L.frontAxleZ - L.steerHeadZ;

    // Front Wheel nested strictly under steer_f_pivot
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, localWheelY, localWheelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // Steering Collar, Triple Clamp & Twin Front Fork Tubes
    const steerCollar = makeMesh('steer_head_collar', makeLatheProfile([[0, -0.03 * S], [0.068 * S, -0.03 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 14), matChrome);
    steerFPivot.add(steerCollar);

    const tripleClamp = makeMesh('front_triple_clamp', makeRoundedBox(0.21 * S, 0.038 * S, 0.085 * S, 0.012 * S, 1, 2.4), matAlloy);
    tripleClamp.position.set(0, localWheelY + L.rWheel + 0.14 * S, localWheelZ - 0.06 * S);
    steerFPivot.add(tripleClamp);
    makeStrutBetween('steer_stem_tube', [0, 0.04 * S, 0], [0, localWheelY + L.rWheel + 0.14 * S, localWheelZ - 0.06 * S], 0.026 * S, matAlloy, { parent: steerFPivot, embed: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_${tag}`, [sgn * 0.088 * S, localWheelY + L.rWheel + 0.14 * S, localWheelZ - 0.06 * S], [sgn * 0.088 * S, localWheelY, localWheelZ], 0.020 * S, matChrome, { parent: steerFPivot, embed: 0.02 * S });
    }
    makeStrutBetween('front_axle_pin', [-0.095 * S, localWheelY, localWheelZ], [0.095 * S, localWheelY, localWheelZ], 0.018 * S, matAlloy, { parent: steerFPivot, embed: 0.01 * S });

    // Sculpted Front Fender with Chrome Crest Fin (clear of front tire by >= 0.045 * S)
    const fFenderR = L.rWheel + 0.052 * S;
    const fFenderPts = [];
    for (let i = 0; i <= 6; i++) {
        const a = -0.35 + (i / 6) * 2.15;
        fFenderPts.push([0, localWheelY + Math.sin(a) * fFenderR, localWheelZ + Math.cos(a) * fFenderR]);
    }
    const fFenderGeo = makeLoftSurface(fFenderPts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.085 * S, scaleY: 0.030 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.098 * S, scaleY: 0.036 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.082 * S, scaleY: 0.028 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    steerFPivot.add(markNamedPart(makeMesh('front_mudguard_fender', bakeConvexEdgeHighlight(fFenderGeo), matBody)));

    const fenderCrestGeo = makeBeveledExtrude([
        [0, 0], [0.095 * S, 0.008 * S], [0.075 * S, 0.032 * S], [0.012 * S, 0.026 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x' });
    const fenderCrest = makeMesh('front_fender_crest', fenderCrestGeo, matChrome);
    fenderCrest.position.set(0, localWheelY + fFenderR + 0.016 * S, localWheelZ + 0.02 * S);
    steerFPivot.add(fenderCrest);

    // Handlebar Nacelle, Speedometer, Round Chrome Headlight, Grips & Mirrors
    const nacY = L.handlebarY - L.steerHeadY;
    const nacelle = markNamedPart(makeMesh('handlebar_nacelle', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.135 * S, 0.19 * S, 0.048 * S, 2, 2.3)), matBody));
    nacelle.position.set(0, nacY, 0.01 * S);
    steerFPivot.add(nacelle);

    const speedoBezel = makeMesh('speedometer_bezel', makeLatheProfile([
        [0, 0], [L.rSpeedo + 0.009 * S, 0], [L.rSpeedo + 0.009 * S, 0.018 * S], [L.rSpeedo, 0.022 * S], [0, 0.022 * S]
    ], 16), matChrome);
    speedoBezel.position.set(0, nacY + 0.062 * S, -0.015 * S);
    speedoBezel.rotation.x = -0.22;
    steerFPivot.add(speedoBezel);
    mountSurfaceDecal('speedometer_dial_decal', speedoBezel, matSpeedoDecal, [L.rSpeedo * 1.78, L.rSpeedo * 1.78], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const hlRimGeo = makeLatheProfile([
        [0, -0.035 * S], [L.rHeadlight + 0.012 * S, -0.035 * S], [L.rHeadlight + 0.016 * S, 0.018 * S],
        [L.rHeadlight, 0.032 * S], [0, 0.032 * S]
    ], 18);
    hlRimGeo.rotateX(Math.PI * 0.5);
    const hlRim = markNamedPart(makeMesh('headlight_chrome_rim', hlRimGeo, matChrome));
    hlRim.position.set(0, nacY + 0.005 * S, 0.095 * S);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.94, 0], [L.rHeadlight * 0.86, 0.018 * S], [0, 0.028 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, nacY + 0.005 * S, 0.118 * S);
    steerFPivot.add(hlRim, hlLens);
    hlRimGeo.dispose();
    hlLensGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`handlebar_tube_${tag}`, [sgn * 0.13 * S, nacY, 0], [sgn * L.handlebarHalfW, nacY + 0.01 * S, -0.045 * S], 0.016 * S, matChrome, { parent: steerFPivot, embed: 0.02 * S });
        const gripGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.006 * S], [0.024 * S, 0.135 * S], [0.020 * S, 0.145 * S], [0, 0.145 * S]], 12);
        gripGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip);
        grip.position.set(sgn * (L.handlebarHalfW - 0.135 * S), nacY + 0.008 * S, -0.038 * S);
        grip.rotation.y = sgn * 0.18;
        const barEnd = makeMesh(`bar_end_weight_${tag}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.4), matChrome);
        barEnd.position.set(sgn * (L.handlebarHalfW + 0.012 * S), nacY + 0.008 * S, -0.062 * S);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * (L.handlebarHalfW - 0.055 * S), nacY - 0.008 * S, 0.018 * S);
        lever.rotation.y = sgn * 0.25;
        steerFPivot.add(grip, barEnd, lever);
        gripGeo.dispose();

        // Curved Chrome Mirror Stalk + Round Mirror Head
        const stalkGeo = makeTaperedTube([
            [sgn * 0.155 * S, nacY + 0.055 * S, 0.015 * S],
            [sgn * 0.205 * S, nacY + 0.155 * S, 0.010 * S],
            [sgn * 0.285 * S, nacY + 0.185 * S, -0.005 * S]
        ], 0.007 * S, 10, 8);
        const mirrorCapGeo = makeLatheProfile([[0, -0.018 * S], [L.rMirror * 0.85, -0.014 * S], [L.rMirror, 0], [L.rMirror, 0.012 * S], [0, 0.012 * S]], 14);
        mirrorCapGeo.rotateX(-Math.PI * 0.5);
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, mirrorCapGeo, matChrome);
        mirrorCap.position.set(sgn * 0.295 * S, nacY + 0.185 * S, -0.005 * S);
        mirrorCap.rotation.y = -sgn * 0.25;
        const mirrorLensGeo = makeLatheProfile([[0, 0], [L.rMirror * 0.90, 0], [L.rMirror * 0.90, 0.006 * S], [0, 0.006 * S]], 14);
        mirrorLensGeo.rotateX(-Math.PI * 0.5);
        const mirrorLens = makeMesh(`mirror_glass_${tag}`, mirrorLensGeo, matMirrorGlass, false);
        mirrorLens.position.set(sgn * 0.295 * S, nacY + 0.185 * S, -0.017 * S);
        mirrorLens.rotation.y = -sgn * 0.25;
        steerFPivot.add(makeMesh(`mirror_stalk_${tag}`, stalkGeo, matChrome), mirrorCap, mirrorLens);
        mirrorCapGeo.dispose();
        mirrorLensGeo.dispose();
    }

    // Optional Clear Windscreen (`hasWindscreen`)
    if (hasWindscreen) {
        const shieldGeo = makeCurvedPatch(0.42 * S, 0.34 * S, 0.009 * S, 0.075 * S, 0.015 * S, { segX: 12, segY: 8, oval: 0.35 });
        const shield = markNamedPart(makeMesh('front_windscreen', shieldGeo, matGlass, false));
        shield.position.set(0, nacY + 0.235 * S, 0.068 * S);
        shield.rotation.x = -0.18;
        steerFPivot.add(shield);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`windscreen_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.125 * S, nacY + 0.045 * S, 0.055 * S], [sgn * 0.135 * S, nacY + 0.21 * S, 0.072 * S], 0.008 * S, matChrome, { parent: steerFPivot, embed: 0.015 * S });
        }
    }

    // Strongly-Bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.04 * S, L.seatCenterZ + 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.seatY + 0.07 * S, L.seatCenterZ - 0.18 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.cargoSlotY, L.rearRackZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_scooter_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFPivot, { name: 'col_scooter_front', type: 'box', parentNode: steerFPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}