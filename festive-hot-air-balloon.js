// Asset: festive_hot_air_balloon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sculpted 12-gore stylized hot air balloon with woven wicker gondola, twin brass burners, and expedition rigging.

export const meta = {
    id: 'festive_hot_air_balloon',
    name: 'Festive Hot Air Balloon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'interactive_burner', 'aerial_transport'],
    sceneTags: ['vehicle', 'airship', 'balloon', 'aerial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_crimson', options: ['festival_crimson', 'royal_horizon', 'expedition_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBannerRing: { type: 'boolean', group: 'structure', default: true },
        hasExpeditionGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festival Crimson', values: { colorway: 'festival_crimson', accentColor: '', envelopeScale: 1.0, hasBannerRing: true, hasExpeditionGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'royal_horizon', accentColor: '', envelopeScale: 0.85, hasBannerRing: false, hasExpeditionGear: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Voyager', values: { colorway: 'festival_crimson', accentColor: '', envelopeScale: 1.2, hasBannerRing: true, hasExpeditionGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Glow Flight', values: { colorway: 'royal_horizon', accentColor: '#FF9E2C', envelopeScale: 1.05, hasBannerRing: true, hasExpeditionGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Expedition Emerald', values: { colorway: 'expedition_emerald', accentColor: '#00E5FF', envelopeScale: 1.1, hasBannerRing: false, hasExpeditionGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['skyport_mooring_tower', 'wooden_propeller_biplane', 'brass_telescope_tripod', 'canvas_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_crimson', 'royal_horizon', 'expedition_emerald'], 'festival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeScale = clamp(options.envelopeScale, 0.85, 1.2, 1.0);
    const hasBannerRing = options.hasBannerRing !== undefined ? Boolean(options.hasBannerRing) : true;
    const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeScale, hasBannerRing, hasExpeditionGear, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_crimson: { primary: '#C93B4B', cream: '#FFF6E5', banner: '#2F6FD6', trim: '#5A3A22', flame: '#FF9E2C' },
        royal_horizon: { primary: '#2F6FD6', cream: '#F5EFE2', banner: '#E2A83B', trim: '#463122', flame: '#FF9E2C' },
        expedition_emerald: { primary: '#3B8C5A', cream: '#F7F0DC', banner: '#C93B4B', trim: '#523620', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_crimson;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        envelopeScale,
        basketHalfW: 0.68 * S,
        basketWallT: 0.085 * S,
        skidH: 0.075 * S,
        basketFloorY: 0.11 * S,
        basketH: 1.02 * S,
        basketTopY: 1.13 * S,
        burnerY: 2.34 * S,
        cabinClearance: 2.23 * S,
        throatY: 2.74 * S,
        envelopeH: 3.72 * S * envelopeScale,
        rEnvelopeMax: 1.72 * S * envelopeScale,
        rThroat: 0.66 * S * Math.sqrt(envelopeScale),
        rPole: 0.026 * S,
        rCable: 0.013 * S,
        rTank: 0.155 * S,
        tankH: 0.78 * S,
        rCrown: 0.44 * S * envelopeScale,
        hasBannerRing,
        hasExpeditionGear
    });

    const matPrimary = makeMat('mat_balloon_primary', 'primary_surface', { color: pal.primary, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_balloon_cream', 'cloth_accent', { color: pal.cream, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBanner = makeMat('mat_balloon_banner', 'cloth_accent', { color: pal.banner, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_balloon_leather', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matWicker = makeMat('mat_wicker_basket', 'wood_natural', { color: '#B6854C', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matOak = makeMat('mat_oak_skid', 'wood_natural', { color: '#6E4726', roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matCanvas = makeMat('mat_sandbag_canvas', 'cloth_accent', { color: '#D8C39E', roughness: 0.86, metalness: 0.01, microKind: 'cloth' });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_steel_frame', 'metal_hardware', { color: '#454E59', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#D8F3FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.75,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: '#FFE08A', roughness: 0.16, metalness: 0.02,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFE08A', dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_balloon_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a0 = (i * Math.PI) / 4;
            const a1 = a0 + Math.PI / 8;
            const rOut = w * 0.24;
            const rIn = w * 0.10;
            if (i === 0) ctx.moveTo(cx + Math.cos(a0) * rOut, cy + Math.sin(a0) * rOut);
            else ctx.lineTo(cx + Math.cos(a0) * rOut, cy + Math.sin(a0) * rOut);
            ctx.lineTo(cx + Math.cos(a1) * rIn, cy + Math.sin(a1) * rIn);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E3440';
        ctx.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO-01', cx, cy + w * 0.31, w * 0.52);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.06 });

    const matGaugeDecal = makeCanvasDecal('mat_altimeter_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E3440';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * w * 0.32);
            ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.24, cy - w * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#2E3440';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ALT', cx, cy + w * 0.24, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_crimson;
        const fx = rHex(applied.accentColor, p.flame);
        if (matByName.mat_balloon_primary) matByName.mat_balloon_primary.color.set(p.primary);
        if (matByName.mat_balloon_cream) matByName.mat_balloon_cream.color.set(p.cream);
        if (matByName.mat_balloon_banner) matByName.mat_balloon_banner.color.set(p.banner);
        if (matByName.mat_balloon_leather) matByName.mat_balloon_leather.color.set(p.trim);
        if (matByName.mat_burner_flame) {
            matByName.mat_burner_flame.color.set(fx);
            setDayEmissive(matByName.mat_burner_flame, fx, 0.75);
            setNightEmissive(matByName.mat_burner_flame, fx, 1.65);
        }
        if (matByName.mat_lantern_glow) {
            setDayEmissive(matByName.mat_lantern_glow, '#FFE08A', 0.25);
            setNightEmissive(matByName.mat_lantern_glow, fx, 1.55);
        }
    });

    const evalBalloonR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        if (u < 0.56) {
            const k = u / 0.56;
            const s = Math.sin(k * Math.PI * 0.5);
            return L.rThroat + (L.rEnvelopeMax - L.rThroat) * Math.pow(s, 0.82);
        }
        const k = (u - 0.56) / 0.44;
        return L.rEnvelopeMax * Math.cos(k * Math.PI * 0.5);
    };

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'airship_hull', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 10], z: [-10, 10] }
    }));

    const basketPivot = markNamedPart(mountPivotAtLocal('basket_pivot', fuselagePivot, [0, L.burnerY, 0], {
        role: 'gondola_sway', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));
    const toBasketY = (worldY) => worldY - L.burnerY;

    // 1. Wicker Gondola Basket, Oak Skids & Interior Rigging
    for (const [idx, sgn] of [-1, 1].entries()) {
        const skid = makeMesh(`oak_skid_${idx === 0 ? 'r' : 'l'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.basketHalfW * 2.12, 0.018 * S, 2, 2.4)), matOak);
        skid.position.set(sgn * (L.basketHalfW * 0.68), toBasketY(L.skidH * 0.5), 0);
        basketPivot.add(skid);
    }
    const floorDeck = makeMesh('basket_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.basketHalfW * 2.02, 0.08 * S, L.basketHalfW * 2.02, 0.02 * S, 2, 2.4)), matOak);
    floorDeck.position.set(0, toBasketY(L.skidH + 0.035 * S), 0);
    basketPivot.add(markNamedPart(floorDeck));

    const wallSpan = L.basketHalfW * 2.0 - L.basketWallT * 1.1;
    const wallY = toBasketY(L.basketFloorY + L.basketH * 0.5);
    const wallSpecs = [
        ['basket_wall_front', [wallSpan, L.basketH, L.basketWallT], [0, wallY, L.basketHalfW - L.basketWallT * 0.5]],
        ['basket_wall_back', [wallSpan, L.basketH, L.basketWallT], [0, wallY, -(L.basketHalfW - L.basketWallT * 0.5)]],
        ['basket_wall_left', [L.basketWallT, L.basketH, wallSpan - 0.02 * S], [L.basketHalfW - L.basketWallT * 0.5, wallY, 0]],
        ['basket_wall_right', [L.basketWallT, L.basketH, wallSpan - 0.02 * S], [-(L.basketHalfW - L.basketWallT * 0.5), wallY, 0]]
    ];
    for (const [wName, dims, pos] of wallSpecs) {
        const wall = makeMesh(wName, bakeConvexEdgeHighlight(makeRoundedBox(dims[0], dims[1], dims[2], 0.022 * S, 2, 2.3)), matWicker);
        wall.position.set(pos[0], pos[1], pos[2]);
        basketPivot.add(wall);
    }

    const cornerCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [cTag, sx, sz] of cornerCoords) {
        const cx = sx * (L.basketHalfW - 0.025 * S);
        const cz = sz * (L.basketHalfW - 0.025 * S);
        const bolster = makeMesh(`basket_bolster_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.basketH + 0.04 * S, 0.145 * S, 0.036 * S, 2, 2.3)), matLeather);
        bolster.position.set(cx, wallY, cz);
        basketPivot.add(bolster);
    }

    const railY = toBasketY(L.basketTopY + 0.032 * S);
    const railSpecs = [
        ['rim_pad_front', [L.basketHalfW * 2.12, 0.095 * S, 0.135 * S], [0, railY, L.basketHalfW - 0.03 * S]],
        ['rim_pad_back', [L.basketHalfW * 2.12, 0.095 * S, 0.135 * S], [0, railY, -(L.basketHalfW - 0.03 * S)]],
        ['rim_pad_left', [0.135 * S, 0.095 * S, L.basketHalfW * 1.88], [L.basketHalfW - 0.03 * S, railY, 0]],
        ['rim_pad_right', [0.135 * S, 0.095 * S, L.basketHalfW * 1.88], [-(L.basketHalfW - 0.03 * S), railY, 0]]
    ];
    for (const [rName, dims, pos] of railSpecs) {
        const pad = makeMesh(rName, bakeConvexEdgeHighlight(makeRoundedBox(dims[0], dims[1], dims[2], 0.034 * S, 2, 2.2)), matLeather);
        pad.position.set(pos[0], pos[1], pos[2]);
        basketPivot.add(pad);
    }

    // Twin Interior Propane Fuel Cylinders
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.04 * S], [L.rTank, L.tankH * 0.82],
        [L.rTank * 0.65, L.tankH * 0.94], [L.rTank * 0.34, L.tankH], [0, L.tankH]
    ], 14);
    const tankCollarGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.46, 0], [L.rTank * 0.46, 0.075 * S], [0, 0.075 * S]
    ], 12);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tx = sgn * (L.basketHalfW - 0.25 * S);
        const tz = -(L.basketHalfW - 0.26 * S);
        const tank = makeMesh(`fuel_tank_${idx === 0 ? 'r' : 'l'}`, tankGeo, matSteel);
        tank.position.set(tx, toBasketY(L.basketFloorY + 0.02 * S), tz);
        const collar = makeMesh(`fuel_tank_valve_${idx === 0 ? 'r' : 'l'}`, tankCollarGeo, matBrass);
        collar.position.set(tx, toBasketY(L.basketFloorY + 0.02 * S + L.tankH - 0.01 * S), tz);
        basketPivot.add(tank, collar);
    }
    tankGeo.dispose();
    tankCollarGeo.dispose();

    // Pilot Control Console, Altimeter Gauge & Hinged Burner Throttle Valve
    const consoleBox = makeMesh('pilot_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.20 * S, 0.02 * S, 2, 2.4)), matOak);
    consoleBox.position.set(0, toBasketY(L.basketTopY + 0.08 * S), L.basketHalfW - 0.11 * S);
    basketPivot.add(consoleBox);

    const dialGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0, 0.036 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('altimeter_bezel', dialGeo, matBrass);
    dialBezel.position.set(-0.08 * S, toBasketY(L.basketTopY + 0.12 * S), L.basketHalfW - 0.21 * S);
    basketPivot.add(dialBezel);
    mountSurfaceDecal('altimeter_face_decal', dialBezel, matGaugeDecal, [0.115 * S, 0.115 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });
    dialGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('burner_valve_pivot', basketPivot, [0.11 * S, toBasketY(L.basketTopY + 0.16 * S), L.basketHalfW - 0.11 * S], {
        role: 'burner_throttle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const valveOffset = makeOffsetGroup(valvePivot, 'burner_valve_offset', { rot: [-0.28, 0, 0] });
    const leverStem = makeMesh('burner_valve_stem', makeRoundedBox(0.026 * S, 0.18 * S, 0.026 * S, 0.008 * S, 1, 2.5), matBrass);
    leverStem.position.set(0, 0.08 * S, 0);
    const leverKnob = makeMesh('burner_valve_knob', makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matPrimary);
    leverKnob.position.set(0, 0.175 * S, 0);
    valveOffset.add(leverStem, leverKnob);

    // Front Gimbal Navigation Lantern
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', basketPivot, [0, toBasketY(L.basketTopY - 0.04 * S), L.basketHalfW + 0.14 * S], {
        role: 'navigation_lantern', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    makeStrutBetween('lantern_bracket', [0, toBasketY(L.basketTopY - 0.02 * S), L.basketHalfW - 0.04 * S], [0, toBasketY(L.basketTopY - 0.04 * S), L.basketHalfW + 0.15 * S], 0.018 * S, matBrass, { parent: basketPivot });
    const lCapGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.085 * S, 0.03 * S], [0.065 * S, 0.045 * S],
        [0.065 * S, 0.21 * S], [0.095 * S, 0.24 * S], [0.04 * S, 0.29 * S], [0, 0.30 * S]
    ], 12);
    const lHousing = makeMesh('lantern_housing', lCapGeo, matBrass);
    lHousing.position.set(0, -0.30 * S, 0);
    const lGlassGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.074 * S, 0.08 * S], [0.068 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(0, -0.25 * S, 0);
    const lCore = makeMesh('lantern_core', makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 1.4 }), matLanternGlow, false);
    lCore.position.set(0, -0.17 * S, 0);
    lanternPivot.add(lHousing, lGlass, lCore);
    lCapGeo.dispose();
    lGlassGeo.dispose();

    // 2. Upright Burner Frame, Twin Brass Burners & Suspension Rigging
    const frameHalf = L.basketHalfW * 0.72;
    for (const [cTag, sx, sz] of cornerCoords) {
        const botPt = [sx * (L.basketHalfW - 0.05 * S), toBasketY(L.basketTopY - 0.06 * S), sz * (L.basketHalfW - 0.05 * S)];
        const topPt = [sx * frameHalf, 0, sz * frameHalf];
        makeStrutBetween(`burner_upright_${cTag}`, botPt, topPt, L.rPole, matSteel, { embed: 0.03 * S, parent: basketPivot });
    }

    const frameBarLen = frameHalf * 2.0 + 0.06 * S;
    const frameBars = [
        ['burner_frame_f', [frameBarLen, 0.052 * S, 0.052 * S], [0, L.burnerY, frameHalf]],
        ['burner_frame_b', [frameBarLen, 0.052 * S, 0.052 * S], [0, L.burnerY, -frameHalf]],
        ['burner_frame_l', [0.052 * S, 0.052 * S, frameBarLen - 0.04 * S], [frameHalf, L.burnerY, 0]],
        ['burner_frame_r', [0.052 * S, 0.052 * S, frameBarLen - 0.04 * S], [-frameHalf, L.burnerY, 0]]
    ];
    for (const [bName, dims, pos] of frameBars) {
        const bar = makeMesh(bName, bakeConvexEdgeHighlight(makeRoundedBox(dims[0], dims[1], dims[2], 0.012 * S, 1, 2.5)), matSteel);
        bar.position.set(pos[0], pos[1], pos[2]);
        fuselagePivot.add(bar);
    }

    const coilGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.14 * S, 0.06 * S], [0.14 * S, 0.17 * S],
        [0.115 * S, 0.21 * S], [0.08 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const bx = sgn * 0.165 * S;
        const coil = makeMesh(`burner_coil_${tag}`, coilGeo, matBrass);
        coil.position.set(bx, L.burnerY - 0.04 * S, 0);
        fuselagePivot.add(coil);
        makeStrutBetween(`burner_crossbar_${tag}`, [bx, L.burnerY, -frameHalf], [bx, L.burnerY, frameHalf], 0.018 * S, matSteel, { parent: fuselagePivot });
    }
    coilGeo.dispose();

    const flameCoreGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.04 * S], [0.13 * S, 0.16 * S], [0.08 * S, 0.34 * S], [0, 0.46 * S]
    ], 12);
    const flameCore = makeMesh('burner_flame_core', flameCoreGeo, matFlame, false);
    flameCore.position.set(0, L.burnerY + 0.14 * S, 0);
    fuselagePivot.add(markNamedPart(flameCore));
    flameCoreGeo.dispose();

    // Aft Brass Wind-Vane Telemetry Assembly (Back 3/4 Detail)
    const vanePivot = markNamedPart(mountPivotAtLocal('compass_vane_pivot', fuselagePivot, [0, L.burnerY + 0.08 * S, -frameHalf - 0.08 * S], {
        role: 'wind_vane', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-60, 60] }
    }));
    makeStrutBetween('vane_mast', [0, L.burnerY, -frameHalf + 0.02 * S], [0, L.burnerY + 0.10 * S, -frameHalf - 0.09 * S], 0.018 * S, matBrass, { parent: fuselagePivot });
    const vaneFinPts = [[0, -0.05 * S], [0.22 * S, -0.02 * S], [0.28 * S, 0], [0.22 * S, 0.02 * S], [0, 0.05 * S], [-0.16 * S, 0.09 * S], [-0.12 * S, 0], [-0.16 * S, -0.09 * S]];
    const vaneArrow = makeMesh('wind_vane_arrow', makeBeveledExtrude(vaneFinPts, 0.024 * S, 0.005 * S, { axis: 'x' }), matBrass);
    vaneArrow.position.set(0, 0.04 * S, 0);
    vanePivot.add(vaneArrow);

    // 8 Suspension Rigging Cables from Burner Frame to Envelope Throat
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cX = Math.max(-frameHalf, Math.min(frameHalf, Math.cos(ang) * frameHalf * 1.35));
        const cZ = Math.max(-frameHalf, Math.min(frameHalf, Math.sin(ang) * frameHalf * 1.35));
        const tX = Math.cos(ang) * (L.rThroat * 0.96);
        const tZ = Math.sin(ang) * (L.rThroat * 0.96);
        makeStrutBetween(`rigging_cable_${i + 1}`, [cX, L.burnerY + 0.01 * S, cZ], [tX, L.throatY + 0.08 * S, tZ], L.rCable, matSteel, { embed: 0.025 * S, parent: fuselagePivot });
    }

    // 3. Multi-Gore Sculpted Teardrop Envelope
    const envelopePivot = markNamedPart(mountPivotAtLocal('envelope_pivot', fuselagePivot, [0, L.throatY, 0], {
        role: 'balloon_envelope', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // Fireproof Quilted Throat Collar
    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rThroat * 0.98, -0.04 * S], [L.rThroat * 1.08, 0.08 * S],
        [L.rThroat * 1.12, 0.24 * S], [L.rThroat * 0.96, 0.30 * S], [0, 0.30 * S]
    ], 20);
    const throatCollar = makeMesh('envelope_throat_collar', collarGeo, matLeather);
    envelopePivot.add(markNamedPart(throatCollar));
    collarGeo.dispose();

    // Inner Watertight Teardrop Envelope Shell
    const shellPairs = [[0, 0.02 * S]];
    const shellSteps = 18;
    for (let i = 0; i <= shellSteps; i++) {
        const t = i / shellSteps;
        const r = evalBalloonR(t) * 0.96;
        shellPairs.push([Math.max(0.01 * S, r), t * L.envelopeH]);
    }
    shellPairs.push([0, L.envelopeH]);
    const shellGeo = makeLatheProfile(shellPairs, 24);
    const envelopeCore = makeMesh('envelope_inner_shell', shellGeo, matCream);
    envelopePivot.add(markNamedPart(envelopeCore));
    shellGeo.dispose();

    // 12 Raised Pillowy Fabric Gores Alternating Color & Cream
    const goreCount = 12;
    for (let g = 0; g < goreCount; g++) {
        const ang = (g / goreCount) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [];
        const radii = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const t = 0.04 + (i / segs) * 0.92;
            const rBase = evalBalloonR(t);
            const rCenter = rBase * 0.965;
            pts.push([ca * rCenter, t * L.envelopeH, sa * rCenter]);
            const lobeW = Math.max(0.08 * S, (rBase * Math.PI) / goreCount * 0.92);
            radii.push(lobeW);
        }
        const gMat = g % 2 === 0 ? matPrimary : matCream;
        const goreGeo = makeTaperedTube(pts, radii, 14, 8, {
            profile: 'd_trim', aspect: 0.44, normalHint: [ca, 0, sa], capEnds: true
        });
        envelopePivot.add(makeMesh(`envelope_gore_${g + 1}`, goreGeo, gMat));
        goreGeo.dispose();
    }

    // Equatorial Trim Belt & Dual 512px Heraldic Crest Plaques
    const eqT = 0.56;
    const eqY = eqT * L.envelopeH;
    const rEq = evalBalloonR(eqT) + 0.068 * S;
    const beltGeo = makeLatheProfile([
        [rEq - 0.05 * S, eqY - 0.14 * S], [rEq + 0.025 * S, eqY - 0.12 * S],
        [rEq + 0.032 * S, eqY], [rEq + 0.025 * S, eqY + 0.12 * S],
        [rEq - 0.05 * S, eqY + 0.14 * S]
    ], 24);
    envelopePivot.add(markNamedPart(makeMesh('envelope_equator_belt', beltGeo, matBrass)));
    beltGeo.dispose();

    const plaqueGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.055 * S], [0.30 * S, 0.072 * S], [0, 0.072 * S]], 20);
    plaqueGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'front' : 'back';
        const plaque = makeMesh(`crest_plaque_${tag}`, plaqueGeo, matBrass);
        plaque.position.set(0, eqY, sgn * (rEq + 0.015 * S));
        if (sgn < 0) plaque.rotation.y = Math.PI;
        envelopePivot.add(plaque);
        mountSurfaceDecal(`crest_decal_${tag}`, plaque, matCrestDecal, [0.56 * S, 0.56 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });
    }
    plaqueGeo.dispose();

    // Crown Parachute Vent Cap (Top-Down Hero Detail)
    const crownRingGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 1.12, 0], [L.rCrown * 1.15, 0.075 * S], [L.rCrown * 0.92, 0.095 * S], [0, 0.095 * S]
    ], 18);
    const crownRing = makeMesh('envelope_crown_ring', crownRingGeo, matBrass);
    crownRing.position.set(0, L.envelopeH - 0.07 * S, 0);
    envelopePivot.add(crownRing);
    crownRingGeo.dispose();

    const crownVentPivot = markNamedPart(mountPivotAtLocal('crown_vent_pivot', envelopePivot, [0, L.envelopeH + 0.02 * S, -L.rCrown * 0.85], {
        role: 'deflation_vent', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const ventCapGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 0.92, 0], [L.rCrown * 0.85, 0.08 * S], [L.rCrown * 0.32, 0.14 * S], [0, 0.16 * S]
    ], 16);
    const ventCap = makeMesh('crown_vent_cap', ventCapGeo, matPrimary);
    ventCap.position.set(0, 0, L.rCrown * 0.85);
    crownVentPivot.add(ventCap);
    ventCapGeo.dispose();

    // 4. Optional Structure Knob A: Equatorial Festive Pennant Banner Ring
    if (hasBannerRing) {
        const pennantPts = [[-0.14 * S, 0], [0.14 * S, 0], [0, -0.34 * S]];
        const pennantGeo = makeBeveledExtrude(pennantPts, 0.022 * S, 0.005 * S, { axis: 'z' });
        const rBunting = rEq + 0.045 * S;
        const buntingCordGeo = new THREE.TorusGeometry(rBunting, 0.018 * S, 6, 24);
        buntingCordGeo.rotateX(Math.PI * 0.5);
        const buntingCord = makeMesh('banner_bunting_cord', buntingCordGeo, matLeather);
        buntingCord.position.set(0, eqY - 0.15 * S, 0);
        envelopePivot.add(buntingCord);
        buntingCordGeo.dispose();

        for (let p = 0; p < 12; p++) {
            const pAng = (p / 12) * Math.PI * 2 + Math.PI / 12;
            const flag = makeMesh(`festival_pennant_${p + 1}`, pennantGeo, p % 2 === 0 ? matBanner : matPrimary);
            flag.position.set(Math.cos(pAng) * rBunting, eqY - 0.15 * S, Math.sin(pAng) * rBunting);
            flag.rotation.y = -pAng + Math.PI * 0.5;
            flag.rotation.x = 0.18;
            envelopePivot.add(flag);
        }
        pennantGeo.dispose();
    }

    // 5. Optional Structure Knob B: Asymmetric Expedition Gear (Sandbags, Brass Anchor, Rope Ladder)
    if (hasExpeditionGear) {
        const bagGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 19 });
        const bagAnchors = [
            ['fl', L.basketHalfW + 0.075 * S, 0.36 * S],
            ['bl', L.basketHalfW + 0.075 * S, -0.34 * S],
            ['fr', -(L.basketHalfW + 0.075 * S), 0.38 * S],
            ['br', -(L.basketHalfW + 0.075 * S), -0.32 * S]
        ];
        for (const [bTag, bx, bz] of bagAnchors) {
            const bag = makeMesh(`ballast_sandbag_${bTag}`, bagGeo, matCanvas);
            bag.position.set(bx, toBasketY(L.basketTopY - 0.30 * S), bz);
            basketPivot.add(bag);
            makeStrutBetween(`sandbag_rope_${bTag}`, [bx * 0.92, toBasketY(L.basketTopY + 0.02 * S), bz], [bx, toBasketY(L.basketTopY - 0.18 * S), bz], 0.012 * S, matLeather, { parent: basketPivot });
        }
        bagGeo.dispose();

        // Asymmetric Starboard (-X) Brass Grappling Anchor
        const ax = -(L.basketHalfW + 0.08 * S);
        const ay = toBasketY(L.basketFloorY + 0.44 * S);
        makeStrutBetween('anchor_shank', [ax, ay + 0.24 * S, 0], [ax, ay - 0.24 * S, 0], 0.022 * S, matBrass, { parent: basketPivot });
        const flukePts = [[-0.22 * S, 0.08 * S], [-0.14 * S, -0.06 * S], [0, -0.10 * S], [0.14 * S, -0.06 * S], [0.22 * S, 0.08 * S], [0.14 * S, -0.01 * S], [0, -0.04 * S], [-0.14 * S, -0.01 * S]];
        const anchorFluke = makeMesh('anchor_fluke', makeBeveledExtrude(flukePts, 0.032 * S, 0.008 * S, { axis: 'x' }), matBrass);
        anchorFluke.position.set(ax, ay - 0.16 * S, 0);
        const anchorBracket = makeMesh('anchor_hull_bracket', makeRoundedBox(0.11 * S, 0.07 * S, 0.12 * S, 0.014 * S, 1, 2.5), matLeather);
        anchorBracket.position.set(-(L.basketHalfW + 0.02 * S), ay + 0.18 * S, 0);
        basketPivot.add(anchorFluke, anchorBracket);

        // Asymmetric Port (+X) Rolled Rope Ladder & Brass Spyglass Case
        const lx = L.basketHalfW + 0.085 * S;
        const ladderRollGeo = makeLatheProfile([[0, -0.26 * S], [0.095 * S, -0.26 * S], [0.105 * S, 0], [0.095 * S, 0.26 * S], [0, 0.26 * S]], 12);
        ladderRollGeo.rotateX(Math.PI * 0.5);
        const ladderRoll = makeMesh('rope_ladder_roll', ladderRollGeo, matCanvas);
        ladderRoll.position.set(lx, toBasketY(L.basketTopY - 0.12 * S), 0);
        basketPivot.add(ladderRoll);
        ladderRollGeo.dispose();

        for (const [idx, sz] of [-0.15 * S, 0.15 * S].entries()) {
            const strap = makeMesh(`ladder_strap_${idx + 1}`, makeRoundedBox(0.22 * S, 0.22 * S, 0.035 * S, 0.01 * S, 1, 2.4), matLeather);
            strap.position.set(L.basketHalfW + 0.05 * S, toBasketY(L.basketTopY - 0.12 * S), sz);
            basketPivot.add(strap);
        }

        const spyglassCase = makeMesh('spyglass_case', makeRoundedBox(0.11 * S, 0.34 * S, 0.11 * S, 0.025 * S, 2, 2.3), matLeather);
        spyglassCase.position.set(L.basketHalfW + 0.055 * S, toBasketY(L.basketFloorY + 0.34 * S), 0.12 * S);
        spyglassCase.rotation.x = 0.14;
        basketPivot.add(spyglassCase);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', basketPivot, [0, toBasketY(L.basketFloorY + 0.04 * S), 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', basketPivot, [0.30 * S, toBasketY(L.basketFloorY + 0.04 * S), -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_burner', fuselagePivot, [0, L.burnerY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basketPivot, { name: 'col_balloon_basket', type: 'box', parentNode: basketPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_balloon_envelope', type: 'sphere', parentNode: envelopePivot,
        center: [0, L.envelopeH * 0.56, 0], radius: L.rEnvelopeMax * 0.96, layer: 'vehicle'
    });
    addCollider({
        name: 'col_burner_rig', type: 'box', parentNode: fuselagePivot,
        center: [0, L.burnerY, 0], halfExtents: [L.basketHalfW * 0.85, 0.28 * S, L.basketHalfW * 0.85], layer: 'vehicle'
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
            envelopeLength: Number(L.envelopeH.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4))
        }
    });
}