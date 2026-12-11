// Asset: electric_bumper_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Carnival Dodgem

export const meta = {
    id: 'electric_bumper_car',
    name: 'Electric Bumper Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'bump_collision', 'carnival_ride'],
    sceneTags: ['vehicle', 'bumper_car', 'carnival', 'electric', 'arcade', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_red', options: ['carnival_red', 'electric_cyan', 'golden_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.16, min: 1.92, max: 2.40, step: 0.12 },
        hasRollBar: { type: 'boolean', group: 'structure', default: true },
        hasRetroFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Red', values: { colorway: 'carnival_red', accentColor: '', bodyLength: 2.16, hasRollBar: true, hasRetroFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dodgem', values: { colorway: 'electric_cyan', accentColor: '', bodyLength: 1.92, hasRollBar: false, hasRetroFins: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser', values: { colorway: 'golden_retro', accentColor: '', bodyLength: 2.40, hasRollBar: true, hasRetroFins: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Neon Arena Night', values: { colorway: 'electric_cyan', accentColor: '#00E5FF', bodyLength: 2.16, hasRollBar: true, hasRetroFins: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Fin Classic', values: { colorway: 'golden_retro', accentColor: '#FF9E2C', bodyLength: 2.28, hasRollBar: false, hasRetroFins: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_ticket_booth', 'neon_bumper_arena_floor', 'arcade_prize_kiosk', 'vintage_carousel_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_red', 'electric_cyan', 'golden_retro'], 'carnival_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.92, 2.40, 2.16);
    const hasRollBar = options.hasRollBar !== undefined ? Boolean(options.hasRollBar) : true;
    const hasRetroFins = options.hasRetroFins !== undefined ? Boolean(options.hasRetroFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasRollBar, hasRetroFins, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_red: { body: '#D92B3A', stripe: '#FFF4E0', seat: '#2D313A', cushion: '#E54B4B', rim: '#D4A24C', light: '#FF9E2C', num: '07' },
        electric_cyan: { body: '#1999B3', stripe: '#F2F8FC', seat: '#1F2633', cushion: '#32C5E2', rim: '#C8D4E0', light: '#00E5FF', num: '24' },
        golden_retro: { body: '#E69A22', stripe: '#223654', seat: '#4A2E1B', cushion: '#D47B2A', rim: '#E0C070', light: '#FF3B6B', num: '88' }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_red;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: bodyLength * S,
        width: 1.44 * S,
        rBumper: 0.125 * S,
        bumperY: 0.245 * S,
        rWheel: 0.125 * S,
        tireW: 0.092 * S,
        trackHalfW: 0.32 * S,
        frontAxleZ: bodyLength * 0.26 * S,
        rearAxleZ: -bodyLength * 0.26 * S,
        floorBotY: 0.280 * S,
        floorTopY: 0.335 * S,
        beltlineY: 0.72 * S,
        cowlTopY: 0.80 * S,
        cockpitHalfW: 0.41 * S,
        cockpitFrontZ: 0.28 * S,
        cockpitRearZ: -0.38 * S,
        poleBaseY: 0.74 * S,
        poleBaseZ: -bodyLength * 0.35 * S,
        poleLen: 1.58 * S,
        rPole: 0.022 * S,
        rSteer: 0.155 * S,
        rHeadlight: 0.088 * S,
        rTaillight: 0.062 * S,
        rGauge: 0.072 * S,
        hasRollBar,
        hasRetroFins
    });

    const evalStadiumXZ = (ang, rx, rz, p = 2.6) => {
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        return [
            Math.sign(c) * Math.pow(Math.abs(c), 2 / p) * rx,
            Math.sign(s) * Math.pow(Math.abs(s), 2 / p) * rz
        ];
    };

    const makeStadiumLoop3D = (rx, rz, y, segs = 28, p = 2.6) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const [x, z] = evalStadiumXZ(ang, rx, rz, p);
            pts.push([x, y, z]);
        }
        return pts;
    };

    const makeStadiumPts2D = (rx, rz, segs = 24, p = 2.6) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            pts.push(evalStadiumXZ(ang, rx, rz, p));
        }
        return pts;
    };

    // ---- Materials (5-Tier PBR Roughness Ladder, Radial AO on Wheels) ----
    const matBody = makeMat('mat_bumper_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matStripe = makeMat('mat_bumper_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
        color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matDarkTrim = makeMat('mat_bumper_dark_trim', 'secondary_trim', {
        color: '#343B46', roughness: 0.74, metalness: 0.06, microKind: 'panel_lines'
    });
    const matSeat = makeMat('mat_bumper_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.62, metalness: 0.03, microKind: 'leather'
    });
    const matCushion = makeMat('mat_bumper_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.56, metalness: 0.03, microKind: 'leather'
    });
    const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_bumper_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_bumper_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bumper_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bumper_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bumper_caliper', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matLight = makeMat('mat_bumper_light', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_bumper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNeon = makeMat('mat_bumper_neon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    // ---- 512px Procedural Carnival Decals ----
    const decalHoodMat = makeCanvasDecal('mat_decal_hood_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = '#222630';
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.strokeStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E222B';
        ctx.font = `900 ${Math.round(w * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, cx, cy + h * 0.03, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.06 });

    const decalSideMat = makeCanvasDecal('mat_decal_side_bolt', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.56);
        ctx.lineTo(w * 0.52, h * 0.22);
        ctx.lineTo(w * 0.46, h * 0.46);
        ctx.lineTo(w * 0.94, h * 0.36);
        ctx.lineTo(w * 0.46, h * 0.78);
        ctx.lineTo(w * 0.52, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#20242C';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`DODGEM ${pal.num}`, w * 0.92, h * 0.94, w * 0.55);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.06 });

    const decalGaugeMat = makeCanvasDecal('mat_decal_dash_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#151B24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, Math.PI * 0.78, Math.PI * 2.22);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.60, cy + Math.sin(a) * r * 0.60);
            ctx.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF3B4E';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VOLTS', cx, cy + r * 0.46, w * 0.56);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.18,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.15,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bumper_body) matByName.mat_bumper_body.color.set(p.body);
        if (matByName.mat_bumper_stripe) matByName.mat_bumper_stripe.color.set(p.stripe);
        if (matByName.mat_bumper_seat) matByName.mat_bumper_seat.color.set(p.seat);
        if (matByName.mat_bumper_cushion) matByName.mat_bumper_cushion.color.set(p.cushion);
        if (matByName.mat_bumper_rim) matByName.mat_bumper_rim.color.set(p.rim);
        if (matByName.mat_bumper_caliper) matByName.mat_bumper_caliper.color.set(p.body);
        if (matByName.mat_bumper_neon) {
            matByName.mat_bumper_neon.color.set(lx);
            setDayEmissive(matByName.mat_bumper_neon, lx, 0.25);
            setNightEmissive(matByName.mat_bumper_neon, lx, 1.6);
        }
        if (matByName.mat_decal_dash_gauge) {
            setDayEmissive(matByName.mat_decal_dash_gauge, lx, 0.15);
            setNightEmissive(matByName.mat_decal_dash_gauge, lx, 0.95);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // ---- 1. Wrap-Around Pneumatic Rubber Bumper Ring & Underpan ----
    const rxBumper = L.width * 0.5 - L.rBumper;
    const rzBumper = L.length * 0.5 - L.rBumper;
    const bumperLoop = makeStadiumLoop3D(rxBumper, rzBumper, L.bumperY, lodSeg(32, 20));
    const bumperRing = markNamedPart(makeMesh(
        'bumper_rubber_ring',
        makeTaperedTube(bumperLoop, L.rBumper, lodSeg(48, 24), lodSeg(12, 8), { closed: true, normalHint: [0, 1, 0], aspect: 0.92 }),
        matRubber
    ));
    chassisPivot.add(bumperRing);

    const upperRibLoop = makeStadiumLoop3D(rxBumper + 0.014 * S, rzBumper + 0.014 * S, L.bumperY + 0.056 * S, lodSeg(32, 20));
    const lowerRibLoop = makeStadiumLoop3D(rxBumper + 0.012 * S, rzBumper + 0.012 * S, L.bumperY - 0.052 * S, lodSeg(32, 20));
    const chromeBeltLoop = makeStadiumLoop3D(rxBumper - 0.032 * S, rzBumper - 0.032 * S, L.bumperY + L.rBumper * 0.88, lodSeg(32, 20));
    const underglowLoop = makeStadiumLoop3D(rxBumper - 0.025 * S, rzBumper - 0.025 * S, L.bumperY - L.rBumper * 0.82, lodSeg(28, 16));

    chassisPivot.add(
        makeMesh('bumper_rib_upper', makeTaperedTube(upperRibLoop, 0.022 * S, lodSeg(40, 20), 8, { closed: true, normalHint: [0, 1, 0] }), matDarkTrim),
        makeMesh('bumper_rib_lower', makeTaperedTube(lowerRibLoop, 0.022 * S, lodSeg(40, 20), 8, { closed: true, normalHint: [0, 1, 0] }), matDarkTrim),
        makeMesh('bumper_chrome_belt', makeTaperedTube(chromeBeltLoop, 0.020 * S, lodSeg(40, 20), 8, { closed: true, normalHint: [0, 1, 0] }), matChrome),
        makeMesh('bumper_underglow_ring', makeTaperedTube(underglowLoop, 0.016 * S, lodSeg(32, 16), 6, { closed: true, normalHint: [0, 1, 0] }), matNeon, false)
    );

    // Corner Rubber Impact Cleats (4)
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.08 * S, 0.02 * S, 2, 2.4));
    const cleatAngles = [
        ['fl', Math.PI * 0.25], ['fr', Math.PI * 0.75],
        ['rr', Math.PI * 1.25], ['rl', Math.PI * 1.75]
    ];
    for (const [tag, ang] of cleatAngles) {
        const [cx, cz] = evalStadiumXZ(ang, rxBumper + L.rBumper * 0.78, rzBumper + L.rBumper * 0.78);
        const cleat = makeMesh(`bumper_cleat_${tag}`, cleatGeo, matDarkTrim);
        cleat.position.set(cx, L.bumperY, cz);
        cleat.rotation.y = Math.atan2(cx, cz);
        chassisPivot.add(cleat);
    }
    cleatGeo.dispose();

    // Recessed Lower Chassis Floorpan (clear above tires: floorBotY = 0.280*S > 2*rWheel = 0.250*S)
    const panPts = makeStadiumPts2D(rxBumper - 0.02 * S, rzBumper - 0.02 * S, lodSeg(24, 16));
    const underpanGeo = makeBeveledExtrude(panPts, L.floorTopY - L.floorBotY, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const underpan = markNamedPart(makeMesh('chassis_underpan', underpanGeo, matDarkTrim));
    underpan.position.set(0, L.floorBotY + (L.floorTopY - L.floorBotY) * 0.5, 0);
    chassisPivot.add(underpan);
    underpanGeo.dispose();

    // ---- 2. Sculpted Fiberglass Body Shell (Nose Hood, Side Coamings, Rear Deck) ----
    const bodyHalfW = rxBumper - 0.04 * S;
    const noseFrontZ = rzBumper - 0.02 * S;
    const rearBackZ = -rzBumper + 0.02 * S;

    const makeArchProfile = (halfW, topY, botY) => [
        [-halfW, botY],
        [-halfW * 1.02, botY + (topY - botY) * 0.42],
        [-halfW * 0.86, botY + (topY - botY) * 0.82],
        [-halfW * 0.48, topY - 0.01 * S],
        [0, topY],
        [halfW * 0.48, topY - 0.01 * S],
        [halfW * 0.86, botY + (topY - botY) * 0.82],
        [halfW * 1.02, botY + (topY - botY) * 0.42],
        [halfW, botY]
    ];

    const noseGeo = makeLoftSurface(
        [
            [0, 0, L.cockpitFrontZ - 0.04 * S],
            [0, 0, L.cockpitFrontZ + (noseFrontZ - L.cockpitFrontZ) * 0.36],
            [0, 0, L.cockpitFrontZ + (noseFrontZ - L.cockpitFrontZ) * 0.74],
            [0, 0, noseFrontZ]
        ],
        [
            { t: 0.0, profile: makeArchProfile(bodyHalfW * 0.98, L.cowlTopY, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 0.36, profile: makeArchProfile(bodyHalfW * 0.95, L.cowlTopY - 0.06 * S, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 0.74, profile: makeArchProfile(bodyHalfW * 0.84, L.cowlTopY - 0.16 * S, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 1.0, profile: makeArchProfile(bodyHalfW * 0.64, L.floorTopY + 0.16 * S, L.floorTopY - 0.02 * S), scale: 1 }
        ],
        { tubularSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const noseHood = markNamedPart(makeMesh('body_nose_hood', noseGeo, matBody));
    chassisPivot.add(noseHood);
    noseGeo.dispose();

    const rearGeo = makeLoftSurface(
        [
            [0, 0, rearBackZ],
            [0, 0, rearBackZ + (L.cockpitRearZ - rearBackZ) * 0.32],
            [0, 0, rearBackZ + (L.cockpitRearZ - rearBackZ) * 0.70],
            [0, 0, L.cockpitRearZ + 0.04 * S]
        ],
        [
            { t: 0.0, profile: makeArchProfile(bodyHalfW * 0.66, L.floorTopY + 0.22 * S, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 0.32, profile: makeArchProfile(bodyHalfW * 0.88, L.cowlTopY - 0.08 * S, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 0.70, profile: makeArchProfile(bodyHalfW * 0.96, L.cowlTopY - 0.02 * S, L.floorTopY - 0.02 * S), scale: 1 },
            { t: 1.0, profile: makeArchProfile(bodyHalfW * 0.98, L.cowlTopY, L.floorTopY - 0.02 * S), scale: 1 }
        ],
        { tubularSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const rearDeck = markNamedPart(makeMesh('body_rear_deck', rearGeo, matBody));
    chassisPivot.add(rearDeck);
    rearGeo.dispose();

    // Left & Right Sculpted Cockpit Side Coamings + Side Decals
    const sideLen = (L.cockpitFrontZ - L.cockpitRearZ) + 0.14 * S;
    const sideZCenter = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5;
    const sideW = bodyHalfW - L.cockpitHalfW + 0.02 * S;
    const sideH = L.beltlineY - L.floorTopY + 0.04 * S;
    const sideMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.cockpitHalfW + sideW * 0.5 - 0.015 * S);
        const sideMesh = makeMesh(
            `body_side_coaming_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sideW, sideH, sideLen, 0.036 * S, 2, 2.5)),
            matBody
        );
        sideMesh.position.set(sx, L.floorTopY + sideH * 0.5 - 0.02 * S, sideZCenter);
        chassisPivot.add(sideMesh);
        sideMeshes.push(sideMesh);

        const railPts = [
            [sgn * (bodyHalfW - 0.02 * S), L.beltlineY + 0.012 * S, L.cockpitRearZ - 0.02 * S],
            [sgn * (bodyHalfW - 0.01 * S), L.beltlineY + 0.026 * S, sideZCenter],
            [sgn * (bodyHalfW - 0.02 * S), L.beltlineY + 0.018 * S, L.cockpitFrontZ + 0.02 * S]
        ];
        chassisPivot.add(makeMesh(`body_chrome_rail_${tag}`, makeTaperedTube(railPts, 0.018 * S, 10, 8), matChrome));

        const trimBar = makeMesh(`side_stripe_${tag}`, makeRoundedBox(0.024 * S, 0.055 * S, sideLen * 0.92, 0.008 * S, 1, 2.4), matStripe);
        trimBar.position.set(sgn * (bodyHalfW + 0.004 * S), L.floorTopY + sideH * 0.48, sideZCenter);
        chassisPivot.add(trimBar);

        mountSurfaceDecal(`side_livery_${tag}`, sideMesh, decalSideMat, [sideLen * 0.72, sideH * 0.62], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.018 * S, conformToSurface: 'auto'
        });
    }

    // Center Racing Stripe & Hood Roundel Badge Disc
    const hoodStripe = makeMesh('hood_center_stripe', makeRoundedBox(0.22 * S, 0.035 * S, (noseFrontZ - L.cockpitFrontZ) * 0.72, 0.012 * S, 2, 2.4), matStripe);
    hoodStripe.position.set(0, L.cowlTopY - 0.075 * S, L.cockpitFrontZ + (noseFrontZ - L.cockpitFrontZ) * 0.42);
    hoodStripe.rotation.x = 0.28;
    chassisPivot.add(hoodStripe);

    const badgeDiscGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.018 * S], [0.132 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(18, 12));
    const hoodBadge = makeMesh('hood_emblem_disc', badgeDiscGeo, matChrome);
    hoodBadge.position.set(0, L.cowlTopY - 0.070 * S, L.cockpitFrontZ + (noseFrontZ - L.cockpitFrontZ) * 0.44);
    hoodBadge.rotation.x = 0.28;
    chassisPivot.add(hoodBadge);
    badgeDiscGeo.dispose();
    mountSurfaceDecal('hood_number_decal', hoodBadge, decalHoodMat, [0.23 * S, 0.23 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 3. Front Chrome Grille & Twin Bullet Headlights ----
    const grillePanel = makeMesh('front_grille_recess', makeRecessedPanel(0.46 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.010 * S), matChrome);
    grillePanel.position.set(0, L.floorTopY + 0.095 * S, noseFrontZ - 0.01 * S);
    chassisPivot.add(grillePanel);

    for (let i = -1; i <= 1; i++) {
        const bar = makeMesh(`front_grille_bar_${i + 2}`, makeRoundedBox(0.38 * S, 0.018 * S, 0.03 * S, 0.005 * S, 1, 2.4), matBrass);
        bar.position.set(0, L.floorTopY + 0.095 * S + i * 0.036 * S, noseFrontZ + 0.018 * S);
        chassisPivot.add(bar);
    }

    const hlPodGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rHeadlight * 0.48, -0.11 * S], [L.rHeadlight * 0.96, -0.02 * S],
        [L.rHeadlight, 0.06 * S], [L.rHeadlight * 0.88, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(16, 10));
    hlPodGeo.rotateX(Math.PI * 0.5);

    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.82, 0], [L.rHeadlight * 0.78, 0.026 * S],
        [L.rHeadlight * 0.45, 0.044 * S], [0, 0.048 * S]
    ], lodSeg(14, 10));
    hlLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * 0.34 * S;
        const hy = L.floorTopY + 0.24 * S;
        const hz = noseFrontZ - 0.10 * S;
        const pod = makeMesh(`headlight_pod_${tag}`, hlPodGeo, matChrome);
        pod.position.set(hx, hy, hz);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        lens.position.set(hx, hy, hz + 0.068 * S);
        chassisPivot.add(pod, lens);
    }
    hlPodGeo.dispose();
    hlLensGeo.dispose();

    // ---- 4. Open-Top Cockpit: Floor Mat, Pedal, Seat, Dashboard & Articulated Steering ----
    const floorMat = makeMesh('cockpit_floor_mat', makeRoundedBox(L.cockpitHalfW * 1.88, 0.026 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.92, 0.008 * S, 1, 2.4), matRubber);
    floorMat.position.set(0, L.floorTopY + 0.010 * S, sideZCenter);
    chassisPivot.add(floorMat);

    const pedal = makeMesh('accelerator_pedal', makeRoundedBox(0.085 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.4), matChrome);
    pedal.position.set(-0.14 * S, L.floorTopY + 0.045 * S, L.cockpitFrontZ - 0.10 * S);
    pedal.rotation.x = -0.38;
    chassisPivot.add(pedal);

    // Quilted Two-Tone Vinyl Bench/Bucket Seat
    const seatCushion = makeMesh('seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.76, 0.14 * S, 0.42 * S, 0.045 * S, 2, 2.5)), matCushion);
    seatCushion.position.set(0, L.floorTopY + 0.08 * S, L.cockpitRearZ + 0.24 * S);
    const seatBack = makeMesh('seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.72, 0.44 * S, 0.14 * S, 0.048 * S, 2, 2.5)), matSeat);
    seatBack.position.set(0, L.floorTopY + 0.30 * S, L.cockpitRearZ + 0.05 * S);
    seatBack.rotation.x = -0.18;
    const seatTopRoll = makeMesh('seat_top_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.66, 0.11 * S, 0.15 * S, 0.042 * S, 2, 2.4)), matCushion);
    seatTopRoll.position.set(0, L.floorTopY + 0.51 * S, L.cockpitRearZ + 0.005 * S);
    chassisPivot.add(seatCushion, seatBack, seatTopRoll);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_side_bolster_${tag}`, makeRoundedBox(0.11 * S, 0.34 * S, 0.18 * S, 0.036 * S, 2, 2.4), matCushion);
        bolster.position.set(sgn * (L.cockpitHalfW - 0.06 * S), L.floorTopY + 0.26 * S, L.cockpitRearZ + 0.10 * S);
        bolster.rotation.x = -0.14;
        chassisPivot.add(bolster);
    }

    // Dashboard Cowl, Gauge Dial, Coin Slot & Start Button
    const dashCowl = makeMesh('dash_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.cockpitHalfW * 1.88, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.4)), matDarkTrim);
    dashCowl.position.set(0, L.cowlTopY - 0.11 * S, L.cockpitFrontZ - 0.04 * S);
    chassisPivot.add(dashCowl);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.04 * S], [L.rGauge * 0.88, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(16, 10));
    gaugeGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('dash_gauge_housing', gaugeGeo, matChrome);
    gaugeHousing.position.set(0, L.cowlTopY - 0.07 * S, L.cockpitFrontZ - 0.12 * S);
    gaugeHousing.rotation.x = -0.35;
    chassisPivot.add(gaugeHousing);
    gaugeGeo.dispose();
    mountSurfaceDecal('dash_gauge_dial', gaugeHousing, decalGaugeMat, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const coinSlot = makeMesh('dash_coin_slot', makeRecessedPanel(0.08 * S, 0.10 * S, 0.04 * S, 0.012 * S, 0.018 * S, 0.004 * S), matBrass);
    coinSlot.rotation.y = Math.PI;
    coinSlot.position.set(-0.22 * S, L.cowlTopY - 0.11 * S, L.cockpitFrontZ - 0.135 * S);
    const startBtn = makeMesh('dash_start_button', makeRoundedBox(0.045 * S, 0.045 * S, 0.032 * S, 0.014 * S, 1, 2.4), matNeon, false);
    startBtn.position.set(0.22 * S, L.cowlTopY - 0.11 * S, L.cockpitFrontZ - 0.14 * S);
    chassisPivot.add(coinSlot, startBtn);

    // Steering Column & Zeroed Articulated Steering Wheel Pivot
    const colStart = [0, L.cowlTopY - 0.14 * S, L.cockpitFrontZ - 0.06 * S];
    const colEnd = [0, L.cowlTopY - 0.02 * S, L.cockpitFrontZ - 0.26 * S];
    makeStrutBetween('steering_column', colStart, colEnd, [0.030 * S, 0.024 * S], matChrome, { embed: 0.02 * S, parent: chassisPivot });

    const steerWheelPivot = markNamedPart(mountPivotAtLocal('steering_wheel_pivot', chassisPivot, colEnd, {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const steerWheelHost = makeOffsetGroup(steerWheelPivot, 'steering_wheel_offset', { rot: [-0.46, 0, 0] });

    const rimPts = [];
    const rimSegs = lodSeg(20, 14);
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rSteer, Math.sin(a) * L.rSteer, 0]);
    }
    steerWheelHost.add(makeMesh('steering_wheel_rim', makeTaperedTube(rimPts, 0.020 * S, lodSeg(24, 16), 8, { closed: true, normalHint: [0, 0, 1] }), matRubber));

    const hubGeo = makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.025 * S], [0.052 * S, 0.02 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    steerWheelHost.add(makeMesh('steering_wheel_hub', hubGeo, matChrome));
    hubGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const a = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
        makeStrutBetween(`steering_spoke_${i + 1}`, [0, 0, 0], [Math.cos(a) * L.rSteer, Math.sin(a) * L.rSteer, 0], 0.011 * S, matChrome, { embed: 0.01 * S, parent: steerWheelHost });
    }

    // ---- 5. Rear Deck Details, Taillights & Asymmetric Voltage Pod ----
    const rearVent = makeMesh('rear_motor_vent', makeRecessedPanel(0.42 * S, 0.14 * S, 0.06 * S, 0.020 * S, 0.032 * S, 0.008 * S), matDarkTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.floorTopY + 0.14 * S, rearBackZ + 0.015 * S);
    chassisPivot.add(rearVent);

    const rearGuardPts = [
        [-0.36 * S, L.floorTopY + 0.12 * S, rearBackZ + 0.02 * S],
        [-0.34 * S, L.floorTopY + 0.12 * S, rearBackZ - 0.06 * S],
        [0, L.floorTopY + 0.12 * S, rearBackZ - 0.075 * S],
        [0.34 * S, L.floorTopY + 0.12 * S, rearBackZ - 0.06 * S],
        [0.36 * S, L.floorTopY + 0.12 * S, rearBackZ + 0.02 * S]
    ];
    chassisPivot.add(makeMesh('rear_chrome_guard_bar', makeTaperedTube(rearGuardPts, 0.016 * S, 14, 8, { normalHint: [0, 1, 0] }), matChrome));

    const tlPodGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rTaillight, -0.04 * S], [L.rTaillight * 0.96, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(14, 10));
    tlPodGeo.rotateX(-Math.PI * 0.5);
    const tlLensGeo = makeLatheProfile([
        [0, 0], [L.rTaillight * 0.80, 0], [L.rTaillight * 0.72, 0.028 * S], [0, 0.038 * S]
    ], lodSeg(12, 8));
    tlLensGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * 0.34 * S;
        const ty = L.floorTopY + 0.22 * S;
        const tz = rearBackZ + 0.09 * S;
        const pod = makeMesh(`taillight_pod_${tag}`, tlPodGeo, matChrome);
        pod.position.set(tx, ty, tz);
        const lens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTailLight, false);
        lens.position.set(tx, ty, tz - 0.036 * S);
        chassisPivot.add(pod, lens);
    }
    tlPodGeo.dispose();
    tlLensGeo.dispose();

    // Hero Asymmetry: Right-side rear voltage/breaker junction box on rear deck
    const breakerPod = makeMesh('rear_breaker_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.10 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matBrass);
    breakerPod.position.set(-0.24 * S, L.cowlTopY - 0.05 * S, L.poleBaseZ + 0.12 * S);
    const breakerSwitch = makeMesh('rear_breaker_indicator', makeRoundedBox(0.05 * S, 0.03 * S, 0.05 * S, 0.008 * S, 1, 2.2), matNeon, false);
    breakerSwitch.position.set(-0.24 * S, L.cowlTopY + 0.006 * S, L.poleBaseZ + 0.12 * S);
    chassisPivot.add(breakerPod, breakerSwitch);

    // ---- 6. Iconic Electric Trolley Power Pole (Articulated Zeroed Pivot) ----
    const poleBaseGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.092 * S, 0.04 * S], [0.064 * S, 0.09 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(14, 10));
    const poleBase = makeMesh('trolley_base_socket', poleBaseGeo, matChrome);
    poleBase.position.set(0.06 * S, L.poleBaseY - 0.04 * S, L.poleBaseZ);
    chassisPivot.add(poleBase);
    poleBaseGeo.dispose();

    const trolleyPolePivot = markNamedPart(mountPivotAtLocal('trolley_pole_pivot', chassisPivot, [0.06 * S, L.poleBaseY + 0.05 * S, L.poleBaseZ], {
        role: 'antenna_sway', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-16, 16], z: [-16, 16] }
    }));
    const trolleyPoleHost = makeOffsetGroup(trolleyPolePivot, 'trolley_pole_offset', { rot: [-0.14, 0, 0] });

    // Coiled base spring collar
    const springGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.03 * S], [0.034 * S, 0.05 * S], [0.046 * S, 0.075 * S],
        [0.034 * S, 0.10 * S], [0.046 * S, 0.125 * S], [0.032 * S, 0.15 * S], [0, 0.15 * S]
    ], 12);
    trolleyPoleHost.add(makeMesh('trolley_spring_collar', springGeo, matBrass));
    springGeo.dispose();

    // Tapered metallic mast
    const mastGeo = makeLatheProfile([
        [0, 0.12 * S], [L.rPole * 1.15, 0.12 * S], [L.rPole * 0.92, L.poleLen * 0.52],
        [L.rPole * 0.65, L.poleLen], [0, L.poleLen]
    ], 10);
    trolleyPoleHost.add(markNamedPart(makeMesh('trolley_pole_mast', mastGeo, matChrome)));
    mastGeo.dispose();

    // Overhead Contact Harp, Brass Collector Shoe & Neon Spark Ring
    const harpPts = [
        [-0.08 * S, L.poleLen + 0.04 * S, 0],
        [-0.06 * S, L.poleLen - 0.01 * S, 0],
        [0, L.poleLen - 0.02 * S, 0],
        [0.06 * S, L.poleLen - 0.01 * S, 0],
        [0.08 * S, L.poleLen + 0.04 * S, 0]
    ];
    trolleyPoleHost.add(makeMesh('trolley_harp_bracket', makeTaperedTube(harpPts, 0.012 * S, 10, 6, { normalHint: [0, 0, 1] }), matDarkTrim));

    const shoeGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.054 * S, 0.024 * S], [0.038 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const contactShoe = makeMesh('trolley_contact_shoe', shoeGeo, matBrass);
    contactShoe.position.set(0, L.poleLen + 0.035 * S, 0);
    trolleyPoleHost.add(contactShoe);
    shoeGeo.dispose();

    const sparkRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        sparkRingPts.push([Math.cos(a) * 0.068 * S, L.poleLen + 0.065 * S, Math.sin(a) * 0.068 * S]);
    }
    trolleyPoleHost.add(makeMesh('trolley_spark_ring', makeTaperedTube(sparkRingPts, 0.012 * S, 16, 6, { closed: true, normalHint: [0, 1, 0] }), matNeon, false));

    // ---- 7. Structure Knob 1: Chrome Safety Roll Bar & Carnival Pennant (`hasRollBar`) ----
    if (L.hasRollBar) {
        const rbZ = L.cockpitRearZ - 0.03 * S;
        const rbHalfW = L.cockpitHalfW * 0.94;
        const rbH = L.cowlTopY + 0.34 * S;
        const rollPts = [
            [-rbHalfW, L.beltlineY - 0.04 * S, rbZ],
            [-rbHalfW, rbH - 0.08 * S, rbZ - 0.02 * S],
            [-rbHalfW * 0.62, rbH, rbZ - 0.03 * S],
            [0, rbH + 0.02 * S, rbZ - 0.03 * S],
            [rbHalfW * 0.62, rbH, rbZ - 0.03 * S],
            [rbHalfW, rbH - 0.08 * S, rbZ - 0.02 * S],
            [rbHalfW, L.beltlineY - 0.04 * S, rbZ]
        ];
        chassisPivot.add(markNamedPart(makeMesh('safety_rollbar_hoop', makeTaperedTube(rollPts, 0.024 * S, 20, 8, { normalHint: [0, 0, 1] }), matChrome)));

        const rbPad = makeMesh('safety_rollbar_pad', makeRoundedBox(0.38 * S, 0.065 * S, 0.070 * S, 0.024 * S, 2, 2.4), matRubber);
        rbPad.position.set(0, rbH + 0.018 * S, rbZ - 0.03 * S);
        chassisPivot.add(rbPad);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rollbar_brace_${tag}`,
                [sgn * rbHalfW * 0.72, rbH - 0.02 * S, rbZ - 0.03 * S],
                [sgn * rbHalfW * 0.58, L.cowlTopY - 0.04 * S, L.poleBaseZ + 0.14 * S],
                0.016 * S, matChrome, { embed: 0.018 * S, parent: chassisPivot }
            );
        }

        // Asymmetric Carnival Pennant Flag on Left Rollbar Shoulder
        makeStrutBetween('pennant_mast', [rbHalfW * 0.85, rbH - 0.04 * S, rbZ - 0.02 * S], [rbHalfW * 0.90, rbH + 0.30 * S, rbZ - 0.05 * S], 0.008 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        const flagGeo = makeBeveledExtrude([[0, 0], [0, 0.11 * S], [-0.22 * S, 0.055 * S]], 0.012 * S, 0.003 * S, { axis: 'x' });
        const flagMesh = makeMesh('carnival_pennant_flag', flagGeo, matStripe);
        flagMesh.position.set(rbHalfW * 0.90, rbH + 0.18 * S, rbZ - 0.05 * S);
        chassisPivot.add(flagMesh);
        flagGeo.dispose();
    }

    // ---- 8. Structure Knob 2: Sculpted Retro Chrome Tail Fins (`hasRetroFins`) ----
    if (L.hasRetroFins) {
        const finPts = [
            [L.cockpitRearZ + 0.02 * S, L.beltlineY - 0.02 * S],
            [rearBackZ + 0.06 * S, L.cowlTopY + 0.14 * S],
            [rearBackZ + 0.02 * S, L.cowlTopY + 0.11 * S],
            [rearBackZ + 0.04 * S, L.floorTopY + 0.16 * S],
            [L.cockpitRearZ + 0.04 * S, L.floorTopY + 0.24 * S]
        ];
        const finGeo = makeBeveledExtrude(finPts, 0.052 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fin = makeMesh(`retro_tail_fin_${tag}`, finGeo, matBody);
            fin.position.set(sgn * (bodyHalfW - 0.09 * S), 0, 0);
            chassisPivot.add(fin);

            const finEdge = [
                [sgn * (bodyHalfW - 0.09 * S), L.beltlineY + 0.01 * S, L.cockpitRearZ + 0.02 * S],
                [sgn * (bodyHalfW - 0.09 * S), L.cowlTopY + 0.145 * S, rearBackZ + 0.05 * S]
            ];
            chassisPivot.add(makeMesh(`retro_fin_chrome_${tag}`, makeTaperedTube(finEdge, 0.014 * S, 8, 6), matChrome));
        }
        finGeo.dispose();

        // Retro Hood Rocket Ornament
        const rocketGeo = makeLatheProfile([
            [0, -0.10 * S], [0.022 * S, -0.07 * S], [0.028 * S, 0.02 * S], [0.014 * S, 0.09 * S], [0, 0.12 * S]
        ], 10);
        rocketGeo.rotateX(Math.PI * 0.5);
        const hoodRocket = makeMesh('hood_rocket_ornament', rocketGeo, matChrome);
        hoodRocket.position.set(0, L.cowlTopY - 0.11 * S, noseFrontZ - 0.14 * S);
        chassisPivot.add(hoodRocket);
        rocketGeo.dispose();
    }

    // ---- 9. Under-Body Drive/Caster Wheels, Axles & Suspension Struts ----
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.024 * S, matDarkTrim, { embed: 0.015 * S, parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wx = sgn * L.trackHalfW;
            makeStrutBetween(`wheel_strut_${axleTag}${side}`, [wx, L.rWheel + 0.01 * S, zPos], [wx, L.floorBotY + 0.025 * S, zPos], 0.020 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [wx, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-40, 40] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [wx, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // ---- 10. Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.floorTopY + 0.15 * S, L.cockpitRearZ + 0.24 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('trolley_spark_fx', trolleyPoleHost, [0, L.poleLen + 0.07 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });
    addSocket('rear_bumper_fx', chassisPivot, [0, L.bumperY, -L.length * 0.5 - 0.02 * S], [0, Math.PI, 0], {
        accepts: ['vfx_impact']
    });

    addAutoCollider([bumperRing, underpan, noseHood, rearDeck, ...sideMeshes], {
        name: 'col_bumper_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle'
    });
    addCollider({
        name: 'col_trolley_pole', type: 'capsule', parentNode: trolleyPoleHost,
        center: [0, L.poleLen * 0.5, 0], radius: 0.065 * S, height: L.poleLen, axis: 'y', layer: 'vehicle'
    });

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