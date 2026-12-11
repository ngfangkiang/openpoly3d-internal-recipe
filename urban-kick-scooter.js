// Asset: urban_kick_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban commuter kick scooter with steerable front fork, folding T-bar stem, rear step-brake, kickstand, and optional front cargo basket.
// Rig: wheeled_vehicle (chassis_pivot -> steer_front_pivot -> wheel_front_pivot & stem_fold_pivot, wheel_rear_pivot, brake_fender_pivot, kickstand_pivot).

export const meta = {
    id: 'urban_kick_scooter',
    name: 'Urban Kick Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'foldable_stem'],
    sceneTags: ['vehicle', 'scooter', 'commuter', 'micromobility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_teal', options: ['metro_teal', 'crimson_sport', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.50, max: 0.66, step: 0.04 },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Commuter', values: { colorway: 'metro_teal', accentColor: '', deckLength: 0.58, hasFrontBasket: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street', values: { colorway: 'crimson_sport', accentColor: '', deckLength: 0.50, hasFrontBasket: false, foldAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cargo', values: { colorway: 'metro_teal', accentColor: '', deckLength: 0.66, hasFrontBasket: true, foldAmount: 0.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Cruiser', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', deckLength: 0.58, hasFrontBasket: false, foldAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Commuter', values: { colorway: 'crimson_sport', accentColor: '#FF9E2C', deckLength: 0.62, hasFrontBasket: false, foldAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bike_rack', 'commuter_helmet', 'urban_charging_dock', 'city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_teal', 'crimson_sport', 'matte_obsidian'], 'metro_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 0.50, 0.66, 0.58);
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasFrontBasket, foldAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_teal: { body: '#248F8D', trim: '#252B33', rim: '#C6D1DC', caliper: '#FF7A2F', light: '#00E5FF', stripe: '#FFF6E5' },
        crimson_sport: { body: '#C93B4B', trim: '#1F232B', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FF9E2C', stripe: '#FFF6E5' },
        matte_obsidian: { body: '#2E3440', trim: '#181C22', rim: '#8C96A4', caliper: '#00E5FF', light: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_teal;
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheel = 0.095 * S;
    const tireW = 0.036 * S;
    const deckLen = deckLength * S;
    const deckW = 0.168 * S;
    const deckThick = 0.028 * S;
    const deckBotY = 0.084 * S;
    const deckTopY = deckBotY + deckThick;
    const deckCenterY = deckBotY + deckThick * 0.5;
    const deckFrontZ = deckLen * 0.5;
    const deckRearZ = -deckLen * 0.5;
    const rearAxleZ = deckRearZ - rWheel - 0.034 * S;
    const frontAxleZ = deckFrontZ + rWheel + 0.086 * S;
    const headtubeBotY = rWheel * 2 + 0.032 * S;
    const headtubeTopY = headtubeBotY + 0.128 * S;
    const headtubeMidY = (headtubeBotY + headtubeTopY) * 0.5;
    const foldHingeY = headtubeTopY + 0.022 * S;
    const stemTopY = 0.94 * S;
    const stemLen = stemTopY - foldHingeY;
    const barHalfW = 0.22 * S;
    const forkHalfW = tireW * 0.5 + 0.015 * S;
    const foldRad = foldAmount * (78 * Math.PI / 180);

    const L = strictLayout({
        S, rWheel, tireW, deckLen, deckW, deckThick, deckBotY, deckTopY, deckCenterY,
        deckFrontZ, deckRearZ, rearAxleZ, frontAxleZ,
        headtubeBotY, headtubeTopY, headtubeMidY, foldHingeY, stemTopY, stemLen,
        barHalfW, forkHalfW, foldRad,
        rStemOuter: 0.020 * S, rStemInner: 0.015 * S, rBar: 0.013 * S, rBell: 0.024 * S
    });

    const matBody = makeMat('mat_scooter_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.80, hdrClearcoat: 0.55 });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave' });
    const matGrip = makeMat('mat_scooter_grip', 'secondary_trim', { color: '#1E2229', roughness: 0.90, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_scooter_tire', 'secondary_trim', { color: '#1D2128', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_scooter_rim', 'metal_hardware', { color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_scooter_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_scooter_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_scooter_chrome', 'metal_hardware', { color: '#D4DDE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_scooter_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_scooter_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_scooter_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const gripDecalMat = makeCanvasDecal('mat_deck_grip_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.09)';
        ctx.lineWidth = 3;
        for (let y = -h; y < h * 2; y += 26) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + w * 0.45); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w, y); ctx.lineTo(0, y + w * 0.45); ctx.stroke();
        }
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.46, h * 0.08, w * 0.08, h * 0.84);
        ctx.fillStyle = pal.caliper;
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.20 + i * 0.08);
            ctx.beginPath();
            ctx.moveTo(w * 0.28, cy + 16);
            ctx.lineTo(w * 0.50, cy);
            ctx.lineTo(w * 0.72, cy + 16);
            ctx.lineTo(w * 0.72, cy + 28);
            ctx.lineTo(w * 0.50, cy + 12);
            ctx.lineTo(w * 0.28, cy + 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('METRO-K2', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02, transparent: false });

    const sideDecalMat = makeCanvasDecal('mat_deck_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.36, w * 0.54, h * 0.28);
        ctx.fillStyle = pal.caliper;
        ctx.fillRect(w * 0.65, h * 0.36, w * 0.14, h * 0.28);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('K2 URBAN', w * 0.12, h * 0.60, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.08, transparent: true });

    const dashDecalMat = makeCanvasDecal('mat_scooter_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0E141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('24', w * 0.5, h * 0.54, w * 0.76);
        ctx.fillStyle = '#DCE8F5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KM/H', w * 0.5, h * 0.72, w * 0.72);
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? '#38E54D' : '#2D3744';
            ctx.fillRect(w * (0.18 + i * 0.13), h * 0.80, w * 0.10, h * 0.09);
        }
    }, {
        width: 256, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_teal;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_scooter_trim) matByName.mat_scooter_trim.color.set(p.trim);
        if (matByName.mat_scooter_rim) matByName.mat_scooter_rim.color.set(p.rim);
        if (matByName.mat_scooter_caliper) matByName.mat_scooter_caliper.color.set(p.caliper);
        if (matByName.mat_scooter_headlight) {
            matByName.mat_scooter_headlight.color.set(lx);
            setDayEmissive(matByName.mat_scooter_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_scooter_headlight, lx, 1.55);
        }
        if (matByName.mat_scooter_dash_decal) {
            setDayEmissive(matByName.mat_scooter_dash_decal, lx, 0.22);
            setNightEmissive(matByName.mat_scooter_dash_decal, lx, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // ---- Deck Core, Rails, Grip Plate & Under-Deck Spine ----
    const deckCore = markNamedPart(makeMesh(
        'scooter_deck_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckLen, 0.010 * S, 2, 2.4)),
        matBody
    ));
    deckCore.position.set(0, L.deckCenterY, 0);
    chassisPivot.add(deckCore);

    const gripPlate = makeMesh(
        'deck_grip_plate',
        makeRoundedBox(L.deckW * 0.84, 0.007 * S, L.deckLen * 0.88, 0.003 * S, 1, 2.6),
        matGrip
    );
    gripPlate.position.set(0, L.deckTopY + 0.003 * S, -0.006 * S);
    chassisPivot.add(gripPlate);
    mountSurfaceDecal('deck_grip_graphic', gripPlate, gripDecalMat, [L.deckW * 0.78, L.deckLen * 0.82], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(
            `deck_side_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.deckThick * 0.84, L.deckLen * 0.92, 0.005 * S, 2, 2.5)),
            matTrim
        );
        rail.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), L.deckCenterY, 0);
        chassisPivot.add(rail);
        mountSurfaceDecal(`deck_side_stripe_${tag}`, rail, sideDecalMat, [L.deckLen * 0.62, L.deckThick * 0.64], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: chassisPivot
        });

        const underStrip = makeMesh(
            `deck_accent_strip_${tag}`,
            makeRoundedBox(0.008 * S, 0.007 * S, L.deckLen * 0.54, 0.002 * S, 1, 2.5),
            matHeadlight, false
        );
        underStrip.position.set(sgn * (L.deckW * 0.44), L.deckBotY - 0.002 * S, 0);
        chassisPivot.add(underStrip);
    }

    const underSpine = makeMesh(
        'deck_under_spine',
        makeRoundedBox(L.deckW * 0.52, 0.014 * S, L.deckLen * 0.82, 0.005 * S, 2, 2.5),
        matTrim
    );
    underSpine.position.set(0, L.deckBotY - 0.004 * S, 0);
    chassisPivot.add(underSpine);

    for (let i = 0; i < 3; i++) {
        const zRib = (-0.28 + i * 0.28) * L.deckLen;
        const rib = makeMesh(`deck_cross_rib_${i}`, makeRoundedBox(L.deckW * 0.78, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4), matChrome);
        rib.position.set(0, L.deckBotY - 0.004 * S, zRib);
        chassisPivot.add(rib);
    }

    // ---- Rear Dropouts, Shock & Wheel ----
    const rearBridge = makeMesh(
        'rear_dropout_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.76, L.deckThick * 1.15, 0.046 * S, 0.008 * S, 2, 2.4)),
        matBody
    );
    rearBridge.position.set(0, L.deckCenterY + 0.004 * S, L.deckRearZ + 0.010 * S);
    chassisPivot.add(rearBridge);

    const shockGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.019 * S, 0.018 * S],
        [0.019 * S, 0.056 * S], [0.013 * S, 0.060 * S], [0.013 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const rearShock = makeMesh('rear_suspension_shock', shockGeo, matCaliper);
    rearShock.rotation.x = Math.PI * 0.36;
    rearShock.position.set(0, L.deckTopY + 0.006 * S, L.deckRearZ + 0.032 * S);
    chassisPivot.add(rearShock);
    shockGeo.dispose();

    const axleCapGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.009 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rear_dropout_arm_${tag}`,
            [sgn * (L.deckW * 0.32), L.deckCenterY + 0.003 * S, L.deckRearZ + 0.018 * S],
            [sgn * L.forkHalfW, L.rWheel, L.rearAxleZ],
            [0.013 * S, 0.011 * S], matBody, { embed: 0.014 * S, parent: chassisPivot }
        );
        const cap = makeMesh(`rear_axle_cap_${tag}`, axleCapGeo, matChrome);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.forkHalfW + 0.006 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(cap);
    }
    makeStrutBetween('rear_axle_shaft', [-L.forkHalfW, L.rWheel, L.rearAxleZ], [L.forkHalfW, L.rWheel, L.rearAxleZ], 0.009 * S, matChrome, { embed: 0.008 * S, parent: chassisPivot });

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- Rear Step-Brake Fender & Taillight ----
    const brakePivot = markNamedPart(mountPivotAtLocal(
        'brake_fender_pivot', chassisPivot,
        [0, L.deckTopY + 0.008 * S, L.deckRearZ - 0.004 * S],
        { role: 'brake_pedal', axes: ['x'], limitsDeg: { x: [-14, 0] } }
    ));
    const brakeCurvePts = [];
    const rFender = L.rWheel + 0.024 * S;
    for (let i = 0; i <= 8; i++) {
        const ang = (0.18 + (i / 8) * 1.62);
        const yWorld = L.rWheel + Math.sin(ang) * rFender;
        const zWorld = L.rearAxleZ + Math.cos(ang) * rFender;
        brakeCurvePts.push([0, yWorld - (L.deckTopY + 0.008 * S), zWorld - (L.deckRearZ - 0.004 * S)]);
    }
    const rearFenderGeo = makeTaperedTube(brakeCurvePts, 0.028 * S, 12, 8, {
        profile: 'd_trim', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
    });
    brakePivot.add(makeMesh('rear_brake_fender', rearFenderGeo, matTrim));
    rearFenderGeo.dispose();

    const tailHousing = makeMesh('taillight_housing', makeRoundedBox(0.036 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.5), matTrim);
    tailHousing.position.set(0, (L.rWheel + 0.048 * S) - (L.deckTopY + 0.008 * S), (L.rearAxleZ - rFender - 0.002 * S) - (L.deckRearZ - 0.004 * S));
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.026 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTaillight, false);
    tailLens.position.set(0, tailHousing.position.y, tailHousing.position.z - 0.008 * S);
    brakePivot.add(tailHousing, tailLens);

    // ---- Asymmetric Left-Side Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal(
        'kickstand_pivot', chassisPivot,
        [L.deckW * 0.48, L.deckBotY + 0.004 * S, L.deckRearZ + 0.14 * S],
        { role: 'kickstand', axes: ['x', 'z'], limitsDeg: { x: [-82, 0], z: [-22, 0] } }
    ));
    const ksBracket = makeMesh('kickstand_bracket', makeRoundedBox(0.018 * S, 0.022 * S, 0.030 * S, 0.004 * S, 1, 2.4), matTrim);
    kickstandPivot.add(ksBracket);
    const ksDeployed = foldAmount < 0.5;
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: ksDeployed ? [-0.22, 0, 0.24] : [-1.42, 0, 0.06]
    });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0, -L.deckBotY * 0.96, 0], [0.007 * S, 0.006 * S], matChrome, { embed: 0.006 * S, parent: ksOffset });
    const ksFoot = makeMesh('kickstand_foot_pad', makeRoundedBox(0.018 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4), matGrip);
    ksFoot.position.set(0, -L.deckBotY * 0.96, 0);
    ksOffset.add(ksFoot);

    // ---- Front Gooseneck & Headtube Collar ----
    const neckBase = makeMesh(
        'gooseneck_deck_gusset',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.62, 0.036 * S, 0.085 * S, 0.008 * S, 2, 2.4)),
        matBody
    );
    neckBase.position.set(0, L.deckCenterY + 0.014 * S, L.deckFrontZ - 0.020 * S);
    chassisPivot.add(neckBase);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `gooseneck_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.024 * S, L.deckCenterY + 0.014 * S, L.deckFrontZ - 0.024 * S],
            [sgn * 0.014 * S, L.headtubeMidY, L.frontAxleZ - 0.006 * S],
            [0.017 * S, 0.015 * S], matBody, { embed: 0.018 * S, parent: chassisPivot }
        );
    }

    const headtubeGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.025 * S, 0.020 * S],
        [0.025 * S, 0.108 * S], [0.029 * S, 0.112 * S], [0.029 * S, 0.128 * S], [0, 0.128 * S]
    ], 14);
    const headtubeMesh = markNamedPart(makeMesh('steering_headtube', headtubeGeo, matBody));
    headtubeMesh.position.set(0, L.headtubeBotY, L.frontAxleZ);
    chassisPivot.add(headtubeMesh);
    headtubeGeo.dispose();

    const ringGeo = makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const lowerHeadset = makeMesh('headset_bearing_lower', ringGeo, matTrim);
    lowerHeadset.position.set(0, L.headtubeBotY - 0.008 * S, L.frontAxleZ);
    const upperHeadset = makeMesh('headset_bearing_upper', ringGeo, matTrim);
    upperHeadset.position.set(0, L.headtubeTopY - 0.004 * S, L.frontAxleZ);
    chassisPivot.add(lowerHeadset, upperHeadset);
    ringGeo.dispose();

    // ---- Steerable Front Fork & Front Wheel ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headtubeMidY, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-42, 42] }
    }));

    const crownY = L.headtubeBotY - 0.018 * S - L.headtubeMidY;
    const wheelLocalY = L.rWheel - L.headtubeMidY;
    const forkCrown = makeMesh(
        'front_fork_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.25, 0.026 * S, 0.044 * S, 0.007 * S, 2, 2.4)),
        matTrim
    );
    forkCrown.position.set(0, crownY, 0);
    steerPivot.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `front_fork_blade_${tag}`,
            [sgn * L.forkHalfW, crownY, 0],
            [sgn * L.forkHalfW, wheelLocalY, 0],
            [0.013 * S, 0.011 * S], matBody, { embed: 0.012 * S, parent: steerPivot }
        );
        const fCap = makeMesh(`front_axle_cap_${tag}`, axleCapGeo, matChrome);
        fCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        fCap.position.set(sgn * (L.forkHalfW + 0.006 * S), wheelLocalY, 0);
        steerPivot.add(fCap);
    }
    axleCapGeo.dispose();
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW, wheelLocalY, 0], [L.forkHalfW, wheelLocalY, 0], 0.009 * S, matChrome, { embed: 0.008 * S, parent: steerPivot });

    const frontFenderPts = [];
    for (let i = 0; i <= 7; i++) {
        const ang = 0.75 + (i / 7) * 1.45;
        frontFenderPts.push([0, wheelLocalY + Math.sin(ang) * (L.rWheel + 0.022 * S), Math.cos(ang) * (L.rWheel + 0.022 * S)]);
    }
    const frontFenderGeo = makeTaperedTube(frontFenderPts, 0.024 * S, 10, 8, {
        profile: 'd_trim', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
    });
    steerPivot.add(makeMesh('front_wheel_fender', frontFenderGeo, matTrim));
    frontFenderGeo.dispose();

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, wheelLocalY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- Folding Stem Knuckle & Telescoping T-Bar Handlebar ----
    const foldLocalY = L.foldHingeY - L.headtubeMidY;
    const foldKnuckleBase = makeMesh(
        'folding_knuckle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.060 * S, 0.008 * S, 2, 2.4)),
        matTrim
    );
    foldKnuckleBase.position.set(0, foldLocalY - 0.010 * S, 0);
    const foldLever = makeMesh('folding_latch_lever', makeRoundedBox(0.014 * S, 0.052 * S, 0.020 * S, 0.004 * S, 1, 2.4), matCaliper);
    foldLever.position.set(0.032 * S, foldLocalY + 0.004 * S, 0.012 * S);
    foldLever.rotation.x = 0.25;
    steerPivot.add(foldKnuckleBase, foldLever);

    const stemFoldPivot = markNamedPart(mountPivotAtLocal('stem_fold_pivot', steerPivot, [0, foldLocalY, 0], {
        role: 'stem_fold', axes: ['x'], limitsDeg: { x: [-82, 0] }
    }));
    const stemFoldOffset = makeOffsetGroup(stemFoldPivot, 'stem_fold_offset', { rot: [-L.foldRad, 0, 0] });

    const lowerStemH = L.stemLen * 0.54;
    const lowerStemGeo = makeLatheProfile([
        [0, 0], [L.rStemOuter * 1.15, 0], [L.rStemOuter, 0.025 * S],
        [L.rStemOuter, lowerStemH], [0, lowerStemH]
    ], 14);
    stemFoldOffset.add(markNamedPart(makeMesh('stem_lower_tube', lowerStemGeo, matBody)));
    lowerStemGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [L.rStemOuter * 1.32, 0], [L.rStemOuter * 1.32, 0.034 * S], [0, 0.034 * S]], 12);
    const stemCollar = makeMesh('stem_height_collar', collarGeo, matTrim);
    stemCollar.position.set(0, lowerStemH - 0.014 * S, 0);
    const clampLever = makeMesh('stem_clamp_lever', makeRoundedBox(0.012 * S, 0.036 * S, 0.016 * S, 0.003 * S, 1, 2.4), matBrass);
    clampLever.position.set(-L.rStemOuter * 1.45, lowerStemH + 0.004 * S, 0);
    stemFoldOffset.add(stemCollar, clampLever);
    collarGeo.dispose();

    const upperStemH = L.stemLen - lowerStemH + 0.030 * S;
    const upperStemGeo = makeLatheProfile([
        [0, 0], [L.rStemInner, 0], [L.rStemInner, upperStemH], [0, upperStemH]
    ], 12);
    const upperStem = makeMesh('stem_upper_tube', upperStemGeo, matChrome);
    upperStem.position.set(0, lowerStemH - 0.020 * S, 0);
    stemFoldOffset.add(upperStem);
    upperStemGeo.dispose();

    const barClamp = makeMesh(
        'handlebar_t_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, 0.046 * S, 0.009 * S, 2, 2.4)),
        matTrim
    );
    barClamp.position.set(0, L.stemLen, 0);
    stemFoldOffset.add(barClamp);

    makeStrutBetween('handlebar_crossbar', [-L.barHalfW, L.stemLen, 0], [L.barHalfW, L.stemLen, 0], L.rBar, matChrome, { embed: 0.005 * S, parent: stemFoldOffset });

    const gripGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.46, 0], [L.rBar * 1.54, 0.012 * S],
        [L.rBar * 1.42, 0.062 * S], [L.rBar * 1.52, 0.110 * S], [L.rBar * 1.38, 0.116 * S], [0, 0.116 * S]
    ], 12);
    const endPlugGeo = makeLatheProfile([[0, 0], [L.rBar * 1.36, 0], [L.rBar * 1.24, 0.014 * S], [0, 0.016 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip);
        grip.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        grip.position.set(sgn * (L.barHalfW - 0.116 * S), L.stemLen, 0);
        const plug = makeMesh(`handlebar_plug_${tag}`, endPlugGeo, matCaliper);
        plug.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        plug.position.set(sgn * (L.barHalfW - 0.002 * S), L.stemLen, 0);
        stemFoldOffset.add(grip, plug);
    }
    gripGeo.dispose();
    endPlugGeo.dispose();

    // ---- Right Brake Lever & Cable + Left Brass Commuter Bell (Asymmetry) ----
    const brakePerch = makeMesh('brake_lever_perch', makeRoundedBox(0.022 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.4), matTrim);
    brakePerch.position.set(-L.barHalfW * 0.44, L.stemLen - 0.004 * S, 0.008 * S);
    const brakeBlade = makeMesh('brake_lever_blade', makeRoundedBox(0.072 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4), matChrome);
    brakeBlade.position.set(-L.barHalfW * 0.66, L.stemLen - 0.008 * S, 0.030 * S);
    brakeBlade.rotation.y = 0.24;
    stemFoldOffset.add(brakePerch, brakeBlade);

    const cableGeo = makeTaperedTube([
        [-L.barHalfW * 0.44, L.stemLen - 0.010 * S, 0.020 * S],
        [-0.048 * S, L.stemLen - 0.11 * S, 0.038 * S],
        [-0.024 * S, L.stemLen * 0.42, 0.024 * S],
        [-0.018 * S, 0.035 * S, 0.018 * S]
    ], 0.0045 * S, 12, 6, { capEnds: true });
    stemFoldOffset.add(makeMesh('brake_cable_conduit', cableGeo, matTrim));
    cableGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
        [0, 0], [L.rBell, 0], [L.rBell * 0.96, 0.010 * S],
        [L.rBell * 0.68, 0.018 * S], [0, 0.021 * S]
    ], 12);
    const bellDome = makeMesh('commuter_bell_dome', bellDomeGeo, matBrass);
    bellDome.position.set(L.barHalfW * 0.42, L.stemLen + L.rBar + 0.004 * S, 0.006 * S);
    const bellStriker = makeMesh('commuter_bell_striker', makeRoundedBox(0.014 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4), matTrim);
    bellStriker.position.set(L.barHalfW * 0.42, L.stemLen + L.rBar + 0.008 * S, -0.018 * S);
    stemFoldOffset.add(bellDome, bellStriker);
    bellDomeGeo.dispose();

    // ---- Cockpit Speedometer Console & Front LED Headlight ----
    const consolePod = makeMesh(
        'cockpit_console_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.056 * S, 0.006 * S, 2, 2.4)),
        matTrim
    );
    consolePod.position.set(0, L.stemLen + 0.026 * S, 0.004 * S);
    consolePod.rotation.x = 0.28;
    stemFoldOffset.add(consolePod);
    mountSurfaceDecal('cockpit_console_screen', consolePod, dashDecalMat, [0.052 * S, 0.042 * S], {
        face: '+y', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: stemFoldOffset
    });

    const hlHousing = makeMesh(
        'front_headlight_housing',
        makeRecessedPanel(0.058 * S, 0.042 * S, 0.048 * S, 0.008 * S, 0.014 * S, 0.005 * S),
        matTrim
    );
    hlHousing.position.set(0, L.stemLen - 0.046 * S, 0.032 * S);
    const hlLens = makeMesh('front_headlight_lens', makeRoundedBox(0.040 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.6), matHeadlight, false);
    hlLens.position.set(0, L.stemLen - 0.046 * S, 0.052 * S);
    const hlGlass = makeMesh('front_headlight_glass', makeRoundedBox(0.044 * S, 0.028 * S, 0.005 * S, 0.002 * S, 1, 2.6), matGlass, false);
    hlGlass.position.set(0, L.stemLen - 0.046 * S, 0.057 * S);
    stemFoldOffset.add(hlHousing, hlLens, hlGlass);

    // ---- Optional Front Utility Basket (Structure Knob) ----
    if (hasFrontBasket) {
        const bW = 0.24 * S;
        const bH = 0.16 * S;
        const bD = 0.17 * S;
        const bCenterY = L.stemLen - 0.17 * S;
        const bCenterZ = 0.115 * S;

        const basketBase = makeMesh('front_basket_floor', bakeConvexEdgeHighlight(makeRoundedBox(bW, 0.012 * S, bD, 0.004 * S, 2, 2.4)), matTrim);
        basketBase.position.set(0, bCenterY - bH * 0.5, bCenterZ);
        stemFoldOffset.add(basketBase);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`basket_mount_upper_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.018 * S, bCenterY + bH * 0.34, 0.012 * S], [sgn * bW * 0.36, bCenterY + bH * 0.34, bCenterZ - bD * 0.48], 0.006 * S, matChrome, { embed: 0.008 * S, parent: stemFoldOffset });
            makeStrutBetween(`basket_mount_lower_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.018 * S, bCenterY - bH * 0.44, 0.012 * S], [sgn * bW * 0.36, bCenterY - bH * 0.44, bCenterZ - bD * 0.42], 0.006 * S, matChrome, { embed: 0.008 * S, parent: stemFoldOffset });
            for (const zSgn of [-1, 1]) {
                makeStrutBetween(
                    `basket_corner_post_${sgn > 0 ? 'l' : 'r'}_${zSgn > 0 ? 'f' : 'b'}`,
                    [sgn * bW * 0.48, bCenterY - bH * 0.5, bCenterZ + zSgn * bD * 0.48],
                    [sgn * bW * 0.52, bCenterY + bH * 0.5, bCenterZ + zSgn * bD * 0.52],
                    0.0055 * S, matChrome, { embed: 0.006 * S, parent: stemFoldOffset }
                );
            }
        }
        for (const frac of [0.05, 0.50]) {
            const rY = bCenterY + bH * frac;
            const xSpan = bW * (0.50 + frac * 0.04);
            const zSpan = bD * (0.50 + frac * 0.04);
            makeStrutBetween(`basket_rail_f_${frac}`, [-xSpan, rY, bCenterZ + zSpan], [xSpan, rY, bCenterZ + zSpan], 0.005 * S, matChrome, { embed: 0.005 * S, parent: stemFoldOffset });
            makeStrutBetween(`basket_rail_b_${frac}`, [-xSpan, rY, bCenterZ - zSpan], [xSpan, rY, bCenterZ - zSpan], 0.005 * S, matChrome, { embed: 0.005 * S, parent: stemFoldOffset });
            makeStrutBetween(`basket_rail_l_${frac}`, [xSpan, rY, bCenterZ - zSpan], [xSpan, rY, bCenterZ + zSpan], 0.005 * S, matChrome, { embed: 0.005 * S, parent: stemFoldOffset });
            makeStrutBetween(`basket_rail_r_${frac}`, [-xSpan, rY, bCenterZ - zSpan], [-xSpan, rY, bCenterZ + zSpan], 0.005 * S, matChrome, { embed: 0.005 * S, parent: stemFoldOffset });
        }
        const frontReflector = makeMesh('basket_front_reflector', makeRoundedBox(0.058 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5), matCaliper);
        frontReflector.position.set(0, bCenterY + bH * 0.12, bCenterZ + bD * 0.53);
        stemFoldOffset.add(frontReflector);

        addSocket('cargo_slot', stemFoldOffset, [0, bCenterY - bH * 0.44, bCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // ---- Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.010 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('grip_l', stemFoldOffset, [L.barHalfW * 0.78, L.stemLen, 0], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('grip_r', stemFoldOffset, [-L.barHalfW * 0.78, L.stemLen, 0], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(chassisPivot, { name: 'col_scooter_deck', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(stemFoldOffset, { name: 'col_scooter_stem', type: 'box', parentNode: stemFoldOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}