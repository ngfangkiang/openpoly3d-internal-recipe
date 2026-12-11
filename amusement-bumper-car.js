// Asset: amusement_bumper_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Classic 1950s Dodgem amusement park bumper car with pneumatic rubber bumper ring,
// sculpted retro tailfins, open quilted cockpit, pivoting lap safety bar, and overhead power collector pole.

export const meta = {
    id: 'amusement_bumper_car',
    name: 'Amusement Park Bumper Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'interactive_safety_bar', 'carnival_ride'],
    sceneTags: ['vehicle', 'bumper_car', 'amusement_park', 'carnival', 'retro', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_cherry', options: ['carnival_cherry', 'aqua_retro', 'starlight_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.30, min: 2.05, max: 2.60, step: 0.15 },
        hasOverheadPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Cherry', values: { colorway: 'carnival_cherry', accentColor: '', bodyLength: 2.30, hasOverheadPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Battery', values: { colorway: 'aqua_retro', accentColor: '', bodyLength: 2.05, hasOverheadPole: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Boarding', values: { colorway: 'starlight_gold', accentColor: '', bodyLength: 2.60, hasOverheadPole: true, openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Midway Night', values: { colorway: 'carnival_cherry', accentColor: '#00E5FF', bodyLength: 2.30, hasOverheadPole: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Retro Cruiser Open', values: { colorway: 'aqua_retro', accentColor: '#FF9E2C', bodyLength: 2.45, hasOverheadPole: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_carousel_pavilion', 'midway_ticket_booth', 'bumper_car_arena_floor', 'amusement_neon_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_cherry', 'aqua_retro', 'starlight_gold'], 'carnival_cherry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.05, 2.60, 2.30);
    const hasOverheadPole = options.hasOverheadPole !== undefined ? Boolean(options.hasOverheadPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasOverheadPole, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carnival_cherry: { body: '#D62839', stripe: '#FFF6E5', seat: '#FFF2DC', trim: '#252A34', rim: '#D4A24C', caliper: '#FF9E2C', neon: '#FFBE0B', decalNum: '07' },
        aqua_retro: { body: '#2EC4B6', stripe: '#FFF6E5', seat: '#FF6B6B', trim: '#1F2630', rim: '#C8D4E0', caliper: '#FF6B6B', neon: '#00E5FF', decalNum: '12' },
        starlight_gold: { body: '#E8A838', stripe: '#2B3A67', seat: '#3A2338', trim: '#20242C', rim: '#D6DFE8', caliper: '#E63946', neon: '#FF3B6B', decalNum: '88' }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_cherry;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        length: bodyLength * S,
        width: 1.24 * S,
        groundClearance: 0.12 * S,
        beltlineY: 0.78 * S,
        cockpitFloorY: 0.25 * S,
        cockpitFrontZ: 0.34 * S,
        cockpitRearZ: -0.52 * S,
        rWheel: 0.19 * S,
        tireW: 0.13 * S,
        frontAxleZ: bodyLength * 0.29 * S,
        rearAxleZ: -bodyLength * 0.28 * S,
        trackHalfW: 0.44 * S,
        bumperY: 0.26 * S,
        rBumperTube: 0.115 * S,
        bumperHalfW: 0.69 * S,
        bumperHalfL: bodyLength * 0.5 * S + 0.085 * S,
        poleH: 1.62 * S,
        rPole: 0.022 * S,
        rHeadlight: 0.095 * S,
        rSteer: 0.17 * S
    });

    const matBody = makeMat('mat_bumper_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.14, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matStripe = makeMat('mat_bumper_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.24, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_bumper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'leather'
    });
    const matSeat = makeMat('mat_bumper_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.56, metalness: 0.02, microKind: 'leather'
    });
    const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_bumper_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_bumper_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bumper_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bumper_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bumper_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bumper_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_bumper_headlight', 'emissive_core', {
        color: '#FFF6D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFE8A3', emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: '#FFE8A3', dayEmissiveIntensity: 0.32, nightEmissive: '#FFE8A3', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_bumper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNeon = makeMat('mat_bumper_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.30, nightEmissive: neonHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSideDecal = makeCanvasDecal('mat_bumper_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.28, w, h * 0.44);
        ctx.fillStyle = '#1E232B';
        const sq = h * 0.14;
        for (let i = 0; i < Math.ceil(w / sq); i++) {
            ctx.fillRect(i * sq, h * 0.28, sq * 0.5, sq);
            ctx.fillRect(i * sq + sq * 0.5, h * 0.28 + sq, sq * 0.5, sq);
        }
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#1E232B';
        ctx.stroke();
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.decalNum, w * 0.5, h * 0.52, h * 0.68);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.05 });

    const matHoodBadge = makeCanvasDecal('mat_bumper_hood_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? w * 0.30 : w * 0.13;
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.25 });

    const matDashDecal = makeCanvasDecal('mat_bumper_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1A1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (const [gx, label] of [[w * 0.24, 'VOLTS'], [w * 0.76, 'BOOST']]) {
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.arc(gx, h * 0.52, h * 0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#D62839';
            ctx.lineWidth = 6;
            ctx.stroke();
            ctx.strokeStyle = '#1E232B';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.52);
            ctx.lineTo(gx + h * 0.18, h * 0.34);
            ctx.stroke();
            ctx.fillStyle = '#1E232B';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, gx, h * 0.74, h * 0.44);
        }
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DODGEM', w * 0.5, h * 0.38, w * 0.34);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.42, h * 0.54, w * 0.16, h * 0.24);
        ctx.fillStyle = '#111418';
        ctx.fillRect(w * 0.485, h * 0.59, w * 0.03, h * 0.14);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.26, metalness: 0.10,
        emissive: neonHex, emissiveIntensity: nightMode ? 0.75 : 0.12,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.12, nightEmissive: neonHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_cherry;
        const nx = rHex(applied.accentColor, p.neon);
        if (matByName.mat_bumper_body) matByName.mat_bumper_body.color.set(p.body);
        if (matByName.mat_bumper_stripe) matByName.mat_bumper_stripe.color.set(p.stripe);
        if (matByName.mat_bumper_seat) matByName.mat_bumper_seat.color.set(p.seat);
        if (matByName.mat_bumper_rim) matByName.mat_bumper_rim.color.set(p.rim);
        if (matByName.mat_bumper_caliper) matByName.mat_bumper_caliper.color.set(p.caliper);
        if (matByName.mat_bumper_neon) {
            matByName.mat_bumper_neon.color.set(nx);
            setDayEmissive(matByName.mat_bumper_neon, nx, 0.30);
            setNightEmissive(matByName.mat_bumper_neon, nx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.08 * S,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.24,
        bevel: 0.035 * S,
        cornerRadius: 0.16 * S,
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.cockpitFloorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('bumper_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const makeStadiumLoop = (halfW, halfL, yVal, segs = 32) => {
        const pts = [];
        const rCorner = Math.min(halfW * 0.88, halfL * 0.42);
        const flatX = Math.max(0.02 * S, halfW - rCorner);
        const flatZ = Math.max(0.02 * S, halfL - rCorner);
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const sx = c >= 0 ? 1 : -1;
            const sz = s >= 0 ? 1 : -1;
            pts.push([sx * flatX + c * rCorner, yVal, sz * flatZ + s * rCorner]);
        }
        return pts;
    };

    const bumperLoopPts = makeStadiumLoop(L.bumperHalfW, L.bumperHalfL, L.bumperY, 32);
    const bumperGeo = makeTaperedTube(bumperLoopPts, L.rBumperTube, 48, 12, {
        profile: 'round', aspect: 0.90, closed: true, normalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('pneumatic_rubber_bumper', bumperGeo, matRubber)));
    bumperGeo.dispose();

    const rubStripPts = makeStadiumLoop(L.bumperHalfW + L.rBumperTube * 0.90, L.bumperHalfL + L.rBumperTube * 0.90, L.bumperY + 0.008 * S, 32);
    const rubStripGeo = makeTaperedTube(rubStripPts, 0.020 * S, 48, 8, {
        profile: 'round', aspect: 0.85, closed: true, normalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('chrome_rub_strip', rubStripGeo, matChrome)));
    rubStripGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const ledPuckGeo = makeRoundedBox(0.065 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    const rivetCount = 12;
    for (let i = 0; i < rivetCount; i++) {
        const idx = Math.floor((i / rivetCount) * rubStripPts.length);
        const [px, py, pz] = rubStripPts[idx];
        const ang = Math.atan2(px, pz);
        const rv = makeMesh(`bumper_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(px + Math.sin(ang) * 0.012 * S, py + 0.036 * S, pz + Math.cos(ang) * 0.012 * S);
        chassisPivot.add(rv);
        if (i % 2 === 0) {
            const led = makeMesh(`bumper_chase_led_${i / 2 + 1}`, ledPuckGeo, matNeon, false);
            led.position.set(px + Math.sin(ang) * 0.006 * S, py - 0.048 * S, pz + Math.cos(ang) * 0.006 * S);
            led.rotation.y = ang;
            chassisPivot.add(led);
        }
    }
    rivetGeo.dispose();
    ledPuckGeo.dispose();

    const hoodDome = markNamedPart(makeMesh(
        'sculpted_front_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.14 * S, L.length * 0.34, 0.055 * S, 3, 2.4, 0.90)),
        matBody
    ));
    hoodDome.position.set(0, L.beltlineY - 0.07 * S, L.cockpitFrontZ + L.length * 0.16);
    hoodDome.rotation.x = 0.11;
    chassisPivot.add(hoodDome);

    const hoodStripe = makeMesh(
        'hood_racing_stripe',
        makeRoundedBox(0.24 * S, 0.026 * S, L.length * 0.30, 0.008 * S, 2, 2.5),
        matStripe
    );
    hoodStripe.position.set(0, L.beltlineY - 0.005 * S, L.cockpitFrontZ + L.length * 0.155);
    hoodStripe.rotation.x = 0.11;
    chassisPivot.add(hoodStripe);

    const hoodSpearGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.02 * S], [0.022 * S, 0.18 * S], [0.008 * S, 0.30 * S], [0, 0.34 * S]
    ], 10);
    hoodSpearGeo.rotateX(Math.PI * 0.5);
    const hoodSpear = makeMesh('chrome_hood_ornament', hoodSpearGeo, matChrome);
    hoodSpear.position.set(0, L.beltlineY - 0.004 * S, L.cockpitFrontZ + L.length * 0.14);
    chassisPivot.add(hoodSpear);
    hoodSpearGeo.dispose();

    mountSurfaceDecal('decal_hood_star', hoodDome, matHoodBadge, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
    });

    const grilleFrame = markNamedPart(makeMesh(
        'front_chrome_grille',
        makeRecessedPanel(L.width * 0.56, 0.20 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S),
        matChrome
    ));
    grilleFrame.position.set(0, L.bumperY + 0.22 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(grilleFrame);

    const toothGeo = makeRoundedBox(0.026 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let t = -2; t <= 2; t++) {
        const tooth = makeMesh(`grille_tooth_${t + 3}`, toothGeo, matChrome);
        tooth.position.set(t * 0.105 * S, L.bumperY + 0.22 * S, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(tooth);
    }
    toothGeo.dispose();

    const hlBezelGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 1.16, 0], [L.rHeadlight * 1.18, 0.06 * S], [L.rHeadlight * 1.08, 0.14 * S], [0, 0.14 * S]
    ], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = new THREE.SphereGeometry(L.rHeadlight * 0.94, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    hlLensGeo.rotateX(Math.PI * 0.5);

    const tlHousingGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.10 * S], [0.052 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    tlHousingGeo.rotateX(-Math.PI * 0.5);
    const tlLensGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);

    const finProfile = [
        [0, 0],
        [0.62 * S, 0],
        [0.48 * S, 0.22 * S],
        [0.06 * S, 0.34 * S],
        [-0.08 * S, 0.26 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.095 * S, 0.018 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const hlBezel = makeMesh(`headlight_pod_${tag}`, hlBezelGeo, matChrome);
        hlBezel.position.set(sgn * (L.width * 0.37), L.beltlineY - 0.19 * S, L.length * 0.5 - 0.06 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(sgn * (L.width * 0.37), L.beltlineY - 0.19 * S, L.length * 0.5 + 0.065 * S);
        chassisPivot.add(hlBezel, hlLens);

        const sideMolding = makeMesh(
            `chrome_side_molding_${tag}`,
            makeRoundedBox(0.032 * S, 0.044 * S, L.length * 0.68, 0.012 * S, 2, 2.5),
            matChrome
        );
        sideMolding.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.12 * S, 0.02 * S);
        chassisPivot.add(sideMolding);

        const fin = markNamedPart(makeMesh(`retro_tailfin_${tag}`, finGeo, matBody));
        fin.position.set(sgn * (L.width * 0.44), L.beltlineY - 0.05 * S, -L.length * 0.5 + 0.08 * S);
        chassisPivot.add(fin);

        const finTrim = makeMesh(
            `tailfin_chrome_crest_${tag}`,
            makeRoundedBox(0.042 * S, 0.032 * S, 0.54 * S, 0.012 * S, 2, 2.5),
            matChrome
        );
        finTrim.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.22 * S, -L.length * 0.5 + 0.32 * S);
        finTrim.rotation.x = 0.24;
        chassisPivot.add(finTrim);

        const tlHousing = makeMesh(`taillight_rocket_${tag}`, tlHousingGeo, matChrome);
        tlHousing.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.04 * S, -L.length * 0.5 + 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTaillight, false);
        tlLens.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.04 * S, -L.length * 0.5 - 0.05 * S);
        chassisPivot.add(tlHousing, tlLens);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();
    tlHousingGeo.dispose();
    tlLensGeo.dispose();
    finGeo.dispose();

    mountSurfaceDecal('decal_side_l', lowerChassisMesh, matSideDecal, [0.56 * S, 0.26 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [0.02 * S, 0.06 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_side_r', lowerChassisMesh, matSideDecal, [0.56 * S, 0.26 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [-0.02 * S, 0.06 * S], conformToSurface: 'auto'
    });

    const rearDeck = markNamedPart(makeMesh(
        'rear_motor_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.16 * S, L.length * 0.24, 0.045 * S, 2, 2.5)),
        matBody
    ));
    rearDeck.position.set(0, L.beltlineY - 0.04 * S, L.cockpitRearZ - L.length * 0.11);
    chassisPivot.add(rearDeck);

    const rearVent = makeMesh(
        'rear_louvered_vent',
        makeRecessedPanel(L.width * 0.46, 0.18 * S, 0.065 * S, 0.020 * S, 0.032 * S, 0.006 * S),
        matTrim
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.012 * S);
    chassisPivot.add(rearVent);

    const rearNeonBar = makeMesh(
        'rear_cowl_neon_bar',
        makeRoundedBox(L.width * 0.52, 0.036 * S, 0.032 * S, 0.010 * S, 1, 2.6),
        matNeon,
        false
    );
    rearNeonBar.position.set(0, L.beltlineY + 0.01 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(rearNeonBar);

    const floorMat = makeMesh(
        'cockpit_floor_mat',
        makeRoundedBox(L.width * 0.74, 0.032 * S, L.cockpitFrontZ - L.cockpitRearZ - 0.04 * S, 0.010 * S, 1, 2.5),
        matRubber
    );
    floorMat.position.set(0, L.cockpitFloorY + 0.015 * S, (L.cockpitFrontZ + L.cockpitRearZ) * 0.5);
    chassisPivot.add(floorMat);

    const seatCushion = markNamedPart(makeMesh(
        'bench_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.16 * S, 0.42 * S, 0.048 * S, 2, 2.4)),
        matSeat
    ));
    seatCushion.position.set(0, L.cockpitFloorY + 0.12 * S, L.cockpitRearZ + 0.25 * S);
    const seatBack = markNamedPart(makeMesh(
        'bench_seat_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.46 * S, 0.14 * S, 0.048 * S, 2, 2.4)),
        matSeat
    ));
    seatBack.position.set(0, L.cockpitFloorY + 0.39 * S, L.cockpitRearZ + 0.08 * S);
    seatBack.rotation.x = -0.18;
    chassisPivot.add(seatCushion, seatBack);

    const bolsterGeo = makeRoundedBox(0.11 * S, 0.42 * S, 0.18 * S, 0.038 * S, 2, 2.4);
    const headrestGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.10 * S, 0.036 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, bolsterGeo, matStripe);
        bolster.position.set(sgn * (L.width * 0.32), L.cockpitFloorY + 0.36 * S, L.cockpitRearZ + 0.14 * S);
        bolster.rotation.x = -0.18;
        const headrest = makeMesh(`seat_headrest_${tag}`, headrestGeo, matSeat);
        headrest.position.set(sgn * 0.20 * S, L.beltlineY + 0.11 * S, L.cockpitRearZ + 0.01 * S);
        headrest.rotation.x = -0.15;
        chassisPivot.add(bolster, headrest);
    }
    bolsterGeo.dispose();
    headrestGeo.dispose();

    const dashHousing = markNamedPart(makeMesh(
        'retro_dashboard_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.22 * S, 0.20 * S, 0.036 * S, 2, 2.5)),
        matTrim
    ));
    dashHousing.position.set(0, L.beltlineY - 0.08 * S, L.cockpitFrontZ - 0.04 * S);
    chassisPivot.add(dashHousing);

    mountSurfaceDecal('decal_dash_gauges', dashHousing, matDashDecal, [0.56 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.01 * S]
    });

    const gasPedal = makeMesh(
        'floor_gas_pedal',
        makeRoundedBox(0.10 * S, 0.028 * S, 0.16 * S, 0.008 * S, 1, 2.5),
        matChrome
    );
    gasPedal.position.set(-0.14 * S, L.cockpitFloorY + 0.06 * S, L.cockpitFrontZ - 0.10 * S);
    gasPedal.rotation.x = -0.52;
    chassisPivot.add(gasPedal);

    const steerColBase = [0, L.beltlineY - 0.14 * S, L.cockpitFrontZ + 0.02 * S];
    const steerColTip = [0, L.beltlineY + 0.06 * S, L.cockpitFrontZ - 0.24 * S];
    makeStrutBetween('steering_column_shaft', steerColBase, steerColTip, [0.028 * S, 0.024 * S], matChrome, {
        parent: chassisPivot, embed: 0.02 * S
    });

    const steerWheelPivot = markNamedPart(mountPivotAtLocal('steering_wheel_pivot', chassisPivot, steerColTip, {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const steerWheelOffset = makeOffsetGroup(steerWheelPivot, 'steering_wheel_tilt', { rot: [0.64, 0, 0] });
    const steerRimGeo = new THREE.TorusGeometry(L.rSteer, 0.022 * S, 8, 22);
    const steerRim = makeMesh('steering_wheel_rim', steerRimGeo, matChrome);
    const steerHub = makeMesh('steering_wheel_hub', makeRoundedBox(0.085 * S, 0.085 * S, 0.055 * S, 0.022 * S, 2, 2.5), matBody);
    steerWheelOffset.add(steerRim, steerHub);
    steerRimGeo.dispose();
    for (let sp = 0; sp < 3; sp++) {
        const ang = (sp * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(`steering_spoke_${sp + 1}`, [0, 0, 0], [Math.cos(ang) * L.rSteer, Math.sin(ang) * L.rSteer, 0], 0.012 * S, matChrome, {
            parent: steerWheelOffset, embed: 0.01 * S
        });
    }

    const wsPts = [
        [-L.width * 0.40, L.beltlineY + 0.08 * S, L.cockpitFrontZ - 0.14 * S],
        [-L.width * 0.28, L.beltlineY + 0.16 * S, L.cockpitFrontZ + 0.06 * S],
        [0, L.beltlineY + 0.19 * S, L.cockpitFrontZ + 0.12 * S],
        [L.width * 0.28, L.beltlineY + 0.16 * S, L.cockpitFrontZ + 0.06 * S],
        [L.width * 0.40, L.beltlineY + 0.08 * S, L.cockpitFrontZ - 0.14 * S]
    ];
    const wsGlassGeo = makeTaperedTube(wsPts, 0.075 * S, 24, 8, {
        profile: 'ribbon', aspect: 0.18, normalHint: [0, 0, 1]
    });
    const wsGlass = makeMesh('speedster_windscreen_glass', wsGlassGeo, matGlass, false);
    const wsTopTrimGeo = makeTaperedTube(wsPts.map(([x, y, z]) => [x, y + 0.065 * S, z]), 0.016 * S, 24, 8, {
        profile: 'round', normalHint: [0, 1, 0]
    });
    const wsTopTrim = makeMesh('windscreen_chrome_frame', wsTopTrimGeo, matChrome);
    chassisPivot.add(wsGlass, wsTopTrim);
    wsGlassGeo.dispose();
    wsTopTrimGeo.dispose();

    const safetyBarPivot = markNamedPart(mountPivotAtLocal('safety_bar_pivot', chassisPivot, [0, L.beltlineY - 0.02 * S, L.cockpitRearZ + 0.34 * S], {
        role: 'safety_bar', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }, defaultOpenRatio: openAmount
    }));
    const safetyBarOffset = makeOffsetGroup(safetyBarPivot, 'safety_bar_offset', { rot: [-openAmount * 1.05, 0, 0] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`safety_bar_arm_${tag}`, [sgn * (L.width * 0.38), 0, 0], [sgn * (L.width * 0.34), 0.12 * S, 0.30 * S], 0.018 * S, matChrome, {
            parent: safetyBarOffset, embed: 0.015 * S
        });
    }
    const lapPad = makeMesh(
        'safety_bar_foam_pad',
        makeRoundedBox(L.width * 0.72, 0.068 * S, 0.068 * S, 0.028 * S, 2, 2.6),
        matRubber
    );
    lapPad.position.set(0, 0.12 * S, 0.30 * S);
    safetyBarOffset.add(lapPad);

    if (hasOverheadPole) {
        const poleBaseX = 0.24 * S;
        const poleBaseY = L.beltlineY + 0.02 * S;
        const poleBaseZ = -L.length * 0.5 + 0.20 * S;

        const poleMountGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.068 * S, 0.06 * S], [0.048 * S, 0.16 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]
        ], 12);
        const poleMount = makeMesh('pole_spring_base', poleMountGeo, matChrome);
        poleMount.position.set(poleBaseX, poleBaseY - 0.02 * S, poleBaseZ);
        chassisPivot.add(poleMount);
        poleMountGeo.dispose();

        const powerPolePivot = markNamedPart(mountPivotAtLocal('power_pole_pivot', chassisPivot, [poleBaseX, poleBaseY + 0.16 * S, poleBaseZ], {
            role: 'antenna_pole', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-14, 14] }
        }));

        const poleShaftPts = [
            [0, -0.02 * S, 0],
            [0, L.poleH * 0.45, -0.04 * S],
            [0, L.poleH * 0.85, -0.10 * S],
            [0, L.poleH, -0.16 * S]
        ];
        const poleShaftGeo = makeTaperedTube(poleShaftPts, [L.rPole, L.rPole * 0.88, L.rPole * 0.76, L.rPole * 0.68], 18, 10);
        powerPolePivot.add(markNamedPart(makeMesh('overhead_power_pole', poleShaftGeo, matChrome)));
        poleShaftGeo.dispose();

        const collectorHead = makeMesh(
            'trolley_collector_shoe',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.18 * S, 0.012 * S, 2, 2.5)),
            matBrass
        );
        collectorHead.position.set(0, L.poleH + 0.01 * S, -0.16 * S);
        const sparkRingGeo = new THREE.TorusGeometry(0.065 * S, 0.014 * S, 6, 14);
        sparkRingGeo.rotateX(Math.PI * 0.5);
        const sparkRing = makeMesh('collector_spark_ring', sparkRingGeo, matNeon, false);
        sparkRing.position.set(0, L.poleH + 0.038 * S, -0.16 * S);
        powerPolePivot.add(collectorHead, sparkRing);
        sparkRingGeo.dispose();

        const cablePts = [
            [poleBaseX - 0.03 * S, poleBaseY + 0.10 * S, poleBaseZ],
            [poleBaseX - 0.10 * S, poleBaseY + 0.05 * S, poleBaseZ + 0.08 * S],
            [poleBaseX - 0.16 * S, poleBaseY - 0.02 * S, poleBaseZ + 0.14 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.014 * S, 12, 8);
        chassisPivot.add(makeMesh('rear_power_cable', cableGeo, matRubber));
        cableGeo.dispose();

        const jBox = makeMesh('power_junction_box', makeRoundedBox(0.09 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
        jBox.position.set(poleBaseX - 0.16 * S, poleBaseY - 0.01 * S, poleBaseZ + 0.14 * S);
        chassisPivot.add(jBox);
    }

    const pennantBase = [-L.width * 0.44, L.beltlineY + 0.20 * S, -L.length * 0.5 + 0.16 * S];
    const pennantTip = [-L.width * 0.46, L.beltlineY + 0.68 * S, -L.length * 0.5 + 0.06 * S];
    makeStrutBetween('carnival_pennant_rod', pennantBase, pennantTip, [0.010 * S, 0.006 * S], matChrome, {
        parent: chassisPivot, embed: 0.02 * S
    });
    const flagGeo = makeBeveledExtrude([[0, 0], [0, 0.14 * S], [-0.26 * S, 0.07 * S]], 0.010 * S, 0.002 * S, { axis: 'x' });
    const flagMesh = makeMesh('carnival_pennant_flag', flagGeo, matStripe);
    flagMesh.position.set(pennantTip[0], pennantTip[1] - 0.14 * S, pennantTip[2] - 0.01 * S);
    chassisPivot.add(flagMesh);
    flagGeo.dispose();

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.032 * S, matTrim, {
            parent: chassisPivot
        });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    addSocket('driver_seat', chassisPivot, [0, L.cockpitFloorY + 0.21 * S, L.cockpitRearZ + 0.26 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('passenger_seat_1', chassisPivot, [-0.22 * S, L.cockpitFloorY + 0.21 * S, L.cockpitRearZ + 0.26 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addAutoCollider(chassisPivot, { name: 'col_bumper_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}