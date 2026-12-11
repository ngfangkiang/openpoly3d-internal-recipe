// Asset: candy_boat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wafer-biscuit lofted hull with open recessed cockpit, whipped-frosting gunwales, twin peppermint paddlewheels, articulated rudder & bow candy chest, optional striped taffy canopy & lollipop lantern.

export const meta = {
    id: 'candy_boat',
    name: 'Candy Paddle Boat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'water_vessel', 'openable_hatch'],
    sceneTags: ['vehicle', 'boat', 'candy', 'fairytale', 'paddleboat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_wafer', options: ['strawberry_wafer', 'mint_chocolate', 'berry_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.5, max: 4.7, step: 0.3 },
        hasCandyCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Wafer', values: { colorway: 'strawberry_wafer', accentColor: '', hullLength: 4.1, hasCandyCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Skiff', values: { colorway: 'mint_chocolate', accentColor: '', hullLength: 3.5, hasCandyCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Taffy Cruise', values: { colorway: 'strawberry_wafer', accentColor: '', hullLength: 4.7, hasCandyCanopy: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Twilight Caramel', values: { colorway: 'berry_caramel', accentColor: '#FF3B6B', hullLength: 4.4, hasCandyCanopy: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Berry Boat', values: { colorway: 'berry_caramel', accentColor: '#FF9E2C', hullLength: 3.8, hasCandyCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_canal_dock', 'gingerbread_lighthouse', 'peppermint_water_wheel', 'sugar_plum_captain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, makeLoftSurface, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFlaredRoof, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_wafer', 'mint_chocolate', 'berry_caramel'], 'strawberry_wafer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.5, 4.7, 4.1);
    const hasCandyCanopy = options.hasCandyCanopy !== undefined ? Boolean(options.hasCandyCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasCandyCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_wafer: {
            wafer: '#D69F66', choco: '#5C3824', frosting: '#FFF4F7', candy: '#F25C78',
            cushion: '#FFD6E0', awning: '#FF7A99', brass: '#E2B24E', glow: '#FF9E2C'
        },
        mint_chocolate: {
            wafer: '#C8925C', choco: '#472B1C', frosting: '#F2FFF9', candy: '#38B89A',
            cushion: '#B8F0DF', awning: '#4CC9A8', brass: '#D8B458', glow: '#00E5FF'
        },
        berry_caramel: {
            wafer: '#C98A4B', choco: '#4E2A3B', frosting: '#FFF6EA', candy: '#9B4DCA',
            cushion: '#E6C2FF', awning: '#B55CE0', brass: '#E8A842', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_wafer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = hullLength * 0.5 * S;
    const beamHalfW = 0.94 * S;
    const keelY = 0.06 * S;
    const floorY = 0.34 * S;
    const gunwaleY = 0.86 * S;
    const cockpitRearZ = -halfL * 0.62;
    const cockpitFrontZ = halfL * 0.34;
    const rPaddle = 0.44 * S;

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        beamHalfW,
        keelY,
        floorY,
        gunwaleY,
        cockpitRearZ,
        cockpitFrontZ,
        cockpitHalfW: beamHalfW - 0.16 * S,
        rPaddle,
        paddleW: 0.24 * S,
        paddleX: beamHalfW + 0.20 * S,
        paddleY: 0.52 * S,
        paddleZ: -0.14 * S,
        rudderY: 0.46 * S,
        rudderZ: -halfL - 0.03 * S,
        helmY: floorY + 0.58 * S,
        helmZ: cockpitFrontZ - 0.36 * S,
        rHelm: 0.21 * S,
        canopyY: gunwaleY + 1.18 * S,
        cabinClearance: 1.18 * S + (gunwaleY - floorY)
    });

    const matWafer = makeMat('mat_boat_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matChoco = makeMat('mat_boat_choco', 'secondary_trim', {
        color: pal.choco, roughness: 0.42, metalness: 0.04, microKind: 'leather'
    });
    const matFrosting = makeMat('mat_boat_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.40, metalness: 0.02
    });
    const matCandy = makeMat('mat_boat_candy', 'primary_surface', {
        color: pal.candy, roughness: 0.26, metalness: 0.06, hdrClearcoat: 0.75
    });
    const matPaddleCandy = makeMat('mat_paddle_candy', 'primary_surface', {
        color: pal.candy, roughness: 0.26, metalness: 0.06, hdrClearcoat: 0.75, aoAxis: 'radial_x'
    });
    const matPaddleFrost = makeMat('mat_paddle_frost', 'secondary_trim', {
        color: pal.frosting, roughness: 0.42, metalness: 0.02, aoAxis: 'radial_x'
    });
    const matPaddleWafer = makeMat('mat_paddle_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x'
    });
    const matCushion = makeMat('mat_boat_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matAwning = makeMat('mat_boat_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sugar_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPeppermintDecal = makeCanvasDecal('mat_peppermint_swirl', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx.fillStyle = pal.frosting;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.candy;
        const blades = 6;
        for (let i = 0; i < blades; i++) {
            const a0 = (i / blades) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            for (let k = 0; k <= 12; k++) {
                const f = k / 12;
                const ang = a0 + f * 0.82;
                ctx.lineTo(cx + Math.cos(ang) * rad * f, cy + Math.sin(ang) * rad * f);
            }
            for (let k = 12; k >= 0; k--) {
                const f = k / 12;
                const ang = a0 + (Math.PI / blades) + f * 0.82;
                ctx.lineTo(cx + Math.cos(ang) * rad * f, cy + Math.sin(ang) * rad * f);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

    const matCompassDecal = makeCanvasDecal('mat_candy_compass', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF8EE';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = i % 2 === 0 ? pal.candy : pal.choco;
            ctx.lineWidth = i % 2 === 0 ? w * 0.028 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.22, cy + Math.sin(ang) * rad * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.78, cy + Math.sin(ang) * rad * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = pal.candy;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.14, cy);
        ctx.lineTo(cx, cy + rad * 0.22);
        ctx.lineTo(cx - rad * 0.14, cy);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

    const matNameplateDecal = makeCanvasDecal('mat_boat_nameplate', (ctx, w, h) => {
        ctx.fillStyle = pal.choco;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SS SUGAR', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_wafer;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boat_wafer) matByName.mat_boat_wafer.color.set(p.wafer);
        if (matByName.mat_paddle_wafer) matByName.mat_paddle_wafer.color.set(p.wafer);
        if (matByName.mat_boat_choco) matByName.mat_boat_choco.color.set(p.choco);
        if (matByName.mat_boat_frosting) matByName.mat_boat_frosting.color.set(p.frosting);
        if (matByName.mat_paddle_frost) matByName.mat_paddle_frost.color.set(p.frosting);
        if (matByName.mat_boat_candy) matByName.mat_boat_candy.color.set(p.candy);
        if (matByName.mat_paddle_candy) matByName.mat_paddle_candy.color.set(p.candy);
        if (matByName.mat_boat_cushion) matByName.mat_boat_cushion.color.set(p.cushion);
        if (matByName.mat_boat_awning) matByName.mat_boat_awning.color.set(p.awning);
        if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(gx);
            setDayEmissive(matByName.mat_candy_glow, gx, 0.32);
            setNightEmissive(matByName.mat_candy_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const sSternCap = makeFuselageCockpitSection(L.beamHalfW * 0.64, L.gunwaleY + 0.04 * S, L.gunwaleY, L.keelY + 0.14 * S, L.cockpitHalfW * 0.6, { closed: true, crownY: L.gunwaleY + 0.06 * S, bellyWidthRatio: 0.56 });
    const sSternBulk = makeFuselageCockpitSection(L.beamHalfW * 0.84, L.gunwaleY + 0.02 * S, L.gunwaleY, L.keelY + 0.05 * S, L.cockpitHalfW * 0.82, { closed: true, crownY: L.gunwaleY + 0.03 * S, bellyWidthRatio: 0.62 });
    const sMidRear = makeFuselageCockpitSection(L.beamHalfW * 0.94, L.gunwaleY, L.floorY, L.keelY, L.cockpitHalfW * 0.92, { bellyWidthRatio: 0.66 });
    const sMidBeam = makeFuselageCockpitSection(L.beamHalfW, L.gunwaleY, L.floorY, L.keelY, L.cockpitHalfW, { bellyWidthRatio: 0.68 });
    const sMidFwd = makeFuselageCockpitSection(L.beamHalfW * 0.92, L.gunwaleY + 0.02 * S, L.floorY, L.keelY + 0.02 * S, L.cockpitHalfW * 0.88, { bellyWidthRatio: 0.62 });
    const sForeBulk = makeFuselageCockpitSection(L.beamHalfW * 0.82, L.gunwaleY + 0.04 * S, L.gunwaleY, L.keelY + 0.05 * S, L.cockpitHalfW * 0.72, { closed: true, crownY: L.gunwaleY + 0.06 * S, bellyWidthRatio: 0.54 });
    const sBowMid = makeFuselageCockpitSection(L.beamHalfW * 0.46, L.gunwaleY + 0.09 * S, L.gunwaleY, L.keelY + 0.12 * S, L.cockpitHalfW * 0.36, { closed: true, crownY: L.gunwaleY + 0.12 * S, bellyWidthRatio: 0.38 });
    const sBowTip = makeFuselageCockpitSection(0.08 * S, L.gunwaleY + 0.16 * S, L.gunwaleY, L.keelY + 0.26 * S, 0.04 * S, { closed: true, crownY: L.gunwaleY + 0.18 * S, bellyWidthRatio: 0.25 });

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 0],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: sSternCap },
        { t: 0.15, profile: sSternBulk },
        { t: 0.20, profile: sMidRear },
        { t: 0.50, profile: sMidBeam },
        { t: 0.66, profile: sMidFwd },
        { t: 0.71, profile: sForeBulk },
        { t: 0.86, profile: sBowMid },
        { t: 1.00, profile: sBowTip }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: 10,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('candy_wafer_hull', hullGeo, matWafer));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelBar = makeMesh('choco_keel_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, L.length * 0.72, 0.025 * S, 2, 2.5)), matChoco);
    keelBar.position.set(0, 0.05 * S, -0.10 * S);
    chassisPivot.add(keelBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.beamHalfW * 0.65, L.gunwaleY + 0.04 * S, -L.halfL + 0.04 * S],
            [sgn * L.beamHalfW * 0.90, L.gunwaleY + 0.02 * S, L.cockpitRearZ],
            [sgn * (L.beamHalfW + 0.01 * S), L.gunwaleY + 0.015 * S, 0],
            [sgn * L.beamHalfW * 0.88, L.gunwaleY + 0.04 * S, L.cockpitFrontZ + 0.06 * S],
            [sgn * L.beamHalfW * 0.45, L.gunwaleY + 0.10 * S, L.halfL * 0.72],
            [0, L.gunwaleY + 0.18 * S, L.halfL - 0.02 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [0.065 * S, 0.072 * S, 0.075 * S, 0.070 * S, 0.062 * S, 0.055 * S], lodSeg(18, 12), 8);
        chassisPivot.add(makeMesh(`frosting_gunwale_${tag}`, railGeo, matFrosting));
        railGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const zDrip = -L.halfL * 0.52 + i * (L.length * 0.28);
            const xNorm = zDrip > L.cockpitFrontZ ? 0.78 : (zDrip < L.cockpitRearZ ? 0.82 : 0.96);
            const dripGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.75, scaleY: 1.55 + (i % 2) * 0.35, scaleZ: 0.88, seed: 31 + i * 7 + (sgn > 0 ? 5 : 0) });
            const drip = makeMesh(`frosting_drip_${tag}_${i + 1}`, dripGeo, matFrosting);
            drip.position.set(sgn * (L.beamHalfW * xNorm + 0.015 * S), L.gunwaleY - 0.05 * S, zDrip);
            drip.rotation.z = sgn * -0.10;
            chassisPivot.add(drip);
            dripGeo.dispose();
        }
    }

    const deckPlankCount = 3;
    const plankLen = (L.cockpitFrontZ - L.cockpitRearZ) - 0.10 * S;
    for (let i = 0; i < deckPlankCount; i++) {
        const px = (i - 1) * 0.42 * S;
        const plank = makeMesh(`cockpit_plank_${i + 1}`, makeRoundedBox(0.36 * S, 0.036 * S, plankLen, 0.010 * S, 1, 2.4), matChoco);
        plank.position.set(px, L.floorY + 0.018 * S, (L.cockpitFrontZ + L.cockpitRearZ) * 0.5);
        chassisPivot.add(plank);
    }

    const driverSeatZ = L.cockpitRearZ + 0.36 * S;
    const driverSeatY = L.floorY + 0.24 * S;
    const driverBenchBase = makeMesh('driver_bench_base', makeRoundedBox(L.cockpitHalfW * 1.65, 0.20 * S, 0.44 * S, 0.04 * S, 2, 2.5), matChoco);
    driverBenchBase.position.set(0, L.floorY + 0.10 * S, driverSeatZ);
    const driverCushion = makeMesh('driver_marshmallow_cushion', makeRoundedBox(L.cockpitHalfW * 1.56, 0.12 * S, 0.40 * S, 0.048 * S, 2, 2.3), matCushion);
    driverCushion.position.set(0, driverSeatY + 0.02 * S, driverSeatZ);
    const driverBackrest = makeMesh('driver_backrest', makeRoundedBox(L.cockpitHalfW * 1.48, 0.34 * S, 0.11 * S, 0.036 * S, 2, 2.4), matCushion);
    driverBackrest.position.set(0, driverSeatY + 0.22 * S, driverSeatZ - 0.18 * S);
    driverBackrest.rotation.x = -0.14;
    chassisPivot.add(driverBenchBase, driverCushion, driverBackrest);

    const passZ = L.cockpitFrontZ - 0.82 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`passenger_base_${tag}`, makeRoundedBox(0.36 * S, 0.18 * S, 0.44 * S, 0.032 * S, 2, 2.5), matChoco);
        seatBase.position.set(sgn * (L.cockpitHalfW - 0.20 * S), L.floorY + 0.09 * S, passZ);
        const seatPad = makeMesh(`passenger_cushion_${tag}`, makeRoundedBox(0.34 * S, 0.10 * S, 0.40 * S, 0.042 * S, 2, 2.3), matCushion);
        seatPad.position.set(sgn * (L.cockpitHalfW - 0.20 * S), L.floorY + 0.22 * S, passZ);
        chassisPivot.add(seatBase, seatPad);
    }

    const helmStand = markNamedPart(makeMesh('helm_console_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.56 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.88)), matChoco));
    helmStand.position.set(0, L.floorY + 0.28 * S, L.helmZ);
    const helmTrim = makeMesh('helm_frosting_cap', makeRoundedBox(0.49 * S, 0.055 * S, 0.36 * S, 0.024 * S, 2, 2.3), matFrosting);
    helmTrim.position.set(0, L.floorY + 0.56 * S, L.helmZ);
    chassisPivot.add(helmStand, helmTrim);

    const compassBezelGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.102 * S, 0.025 * S], [0.090 * S, 0.038 * S], [0, 0.038 * S]], 16);
    const compassBezel = makeMesh('helm_compass_bezel', compassBezelGeo, matBrass);
    compassBezel.position.set(0, L.floorY + 0.58 * S, L.helmZ + 0.02 * S);
    chassisPivot.add(compassBezel);
    compassBezelGeo.dispose();
    mountSurfaceDecal('decal_helm_compass', compassBezel, matCompassDecal, [0.155 * S, 0.155 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.helmY, L.helmZ - 0.20 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmOffset = makeOffsetGroup(helmPivot, 'helm_wheel_offset', { rot: [0.32, 0, openAmount * 0.55] });
    const helmRimGeo = new THREE.TorusGeometry(L.rHelm, 0.026 * S, 8, 20);
    const helmHubGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.056 * S, 0.035 * S], [0, 0.045 * S]], 12);
    helmHubGeo.rotateX(Math.PI * 0.5);
    helmOffset.add(makeMesh('helm_wheel_rim', helmRimGeo, matCandy), makeMesh('helm_wheel_hub', helmHubGeo, matBrass));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * (L.rHelm + 0.045 * S), Math.sin(ang) * (L.rHelm + 0.045 * S), 0], 0.015 * S, matFrosting, { embed: 0.015 * S, parent: helmOffset });
    }
    helmRimGeo.dispose();
    helmHubGeo.dispose();

    const paddleRingGeo = new THREE.TorusGeometry(L.rPaddle * 0.84, 0.028 * S, 8, 20);
    paddleRingGeo.rotateY(Math.PI * 0.5);
    const paddleHubGeo = makeLatheProfile([[0, -0.14 * S], [0.12 * S, -0.14 * S], [0.13 * S, 0.14 * S], [0, 0.14 * S]], 14);
    paddleHubGeo.rotateZ(-Math.PI * 0.5);
    const sponsonArchGeo = new THREE.TorusGeometry(L.rPaddle + 0.095 * S, 0.058 * S, 8, 16, Math.PI);
    sponsonArchGeo.rotateY(Math.PI * 0.5);

    makeStrutBetween('paddle_main_axle', [-L.paddleX, L.paddleY, L.paddleZ], [L.paddleX, L.paddleY, L.paddleZ], 0.048 * S, matChoco, { embed: 0.02 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`paddle_sponson_${tag}`, sponsonArchGeo, matFrosting);
        sponson.position.set(sgn * (L.beamHalfW + 0.04 * S), L.paddleY, L.paddleZ);
        chassisPivot.add(sponson);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, chassisPivot, [sgn * L.paddleX, L.paddleY, L.paddleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const hubMesh = makeMesh(`paddle_hub_${tag}`, paddleHubGeo, matPaddleCandy);
        wPivot.add(hubMesh);
        mountSurfaceDecal(`decal_paddle_swirl_${tag}`, hubMesh, matPeppermintDecal, [0.22 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        for (const rOff of [-L.paddleW * 0.42, L.paddleW * 0.42]) {
            const ring = makeMesh(`paddle_ring_${tag}_${rOff > 0 ? 'o' : 'i'}`, paddleRingGeo, matPaddleFrost);
            ring.position.set(rOff, 0, 0);
            wPivot.add(ring);
        }

        const bladeGeo = makeRoundedBox(L.paddleW, 0.036 * S, 0.15 * S, 0.009 * S, 1, 2.4);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const cy = Math.cos(ang) * L.rPaddle * 0.88;
            const cz = Math.sin(ang) * L.rPaddle * 0.88;
            makeStrutBetween(`paddle_spoke_${tag}_${b + 1}`, [0, 0, 0], [0, cy * 0.92, cz * 0.92], 0.022 * S, matPaddleCandy, { embed: 0.018 * S, parent: wPivot });
            const blade = makeMesh(`paddle_blade_${tag}_${b + 1}`, bladeGeo, matPaddleWafer);
            blade.position.set(0, cy, cz);
            blade.rotation.x = ang;
            wPivot.add(blade);
        }
        bladeGeo.dispose();
    }
    paddleRingGeo.dispose();
    paddleHubGeo.dispose();
    sponsonArchGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'steering_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, (openAmount - 0.25) * 0.45, 0] });
    const rudderPts2D = [
        [0, -0.26 * S], [-0.34 * S, -0.22 * S], [-0.38 * S, 0.08 * S],
        [-0.20 * S, 0.26 * S], [0, 0.28 * S]
    ];
    const rudderBladeGeo = makeBeveledExtrude(rudderPts2D, 0.06 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.025 * S });
    const rudderBlade = makeMesh('wafer_rudder_blade', rudderBladeGeo, matChoco);
    rudderOffset.add(rudderBlade);
    rudderBladeGeo.dispose();
    const tillerPts = [[0, 0.24 * S, -0.02 * S], [0, 0.36 * S, 0.10 * S], [0, 0.34 * S, 0.34 * S]];
    const tillerGeo = makeTaperedTube(tillerPts, [0.028 * S, 0.026 * S, 0.022 * S], 10, 8);
    rudderOffset.add(makeMesh('candy_rudder_tiller', tillerGeo, matCandy));
    tillerGeo.dispose();
    for (const py of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`rudder_pintle_${py > 0 ? 't' : 'b'}`, [0, L.rudderY + py, L.rudderZ + 0.08 * S], [0, L.rudderY + py, L.rudderZ - 0.05 * S], 0.024 * S, matBrass, { embed: 0.015 * S, parent: chassisPivot });
    }

    const lockerZ = L.cockpitFrontZ + 0.36 * S;
    const lockerY = L.gunwaleY + 0.04 * S;
    const lockerBase = markNamedPart(makeMesh('bow_candy_chest_base', makeRecessedPanel(0.56 * S, 0.22 * S, 0.38 * S, 0.048 * S, 0.14 * S, 0.012 * S, { upAxis: '+y' }), matChoco));
    lockerBase.position.set(0, lockerY + 0.09 * S, lockerZ);
    chassisPivot.add(lockerBase);
    for (let g = 0; g < 3; g++) {
        const gumGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 7, hSeg: 5, amp: 0.06, scaleY: 1.15, seed: 80 + g * 11 }));
        const gum = makeMesh(`chest_gumdrop_${g + 1}`, bakeConvexEdgeHighlight(gumGeo), g === 1 ? matGlow : matCandy);
        gum.position.set((g - 1) * 0.12 * S, lockerY + 0.11 * S, lockerZ + (g % 2 === 0 ? -0.03 : 0.04) * S);
        chassisPivot.add(gum);
        gumGeo.dispose();
    }
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, lockerY + 0.20 * S, lockerZ - 0.18 * S], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-85, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const lidMesh = makeMesh('bow_candy_chest_lid', makeRoundedBox(0.58 * S, 0.095 * S, 0.40 * S, 0.032 * S, 2, 2.3), matFrosting);
    lidMesh.position.set(0, 0.042 * S, 0.18 * S);
    const lidClasp = makeMesh('bow_chest_clasp', makeRoundedBox(0.10 * S, 0.065 * S, 0.035 * S, 0.010 * S, 1, 2.4), matBrass);
    lidClasp.position.set(0, 0.015 * S, 0.385 * S);
    lidOffset.add(lidMesh, lidClasp);

    const bowspritPts = [[0, L.gunwaleY + 0.12 * S, L.halfL - 0.22 * S], [0, L.gunwaleY + 0.26 * S, L.halfL + 0.22 * S], [0, L.gunwaleY + 0.36 * S, L.halfL + 0.46 * S]];
    const bowspritGeo = makeTaperedTube(bowspritPts, [0.048 * S, 0.040 * S, 0.028 * S], 10, 8);
    chassisPivot.add(makeMesh('candy_cane_bowsprit', bowspritGeo, matCandy));
    bowspritGeo.dispose();

    const bowLanternCoreGeo = makeFaceted(makeSmoothBlob(0.062 * S, { wSeg: 7, hSeg: 5, amp: 0.10, seed: 44 }));
    const bowLanternCore = makeMesh('bow_lantern_core', bowLanternCoreGeo, matGlow, false);
    bowLanternCore.position.set(0, L.gunwaleY + 0.34 * S, L.halfL + 0.47 * S);
    const bowLanternGlassGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 45 });
    const bowLanternGlass = makeMesh('bow_lantern_glass', bowLanternGlassGeo, matGlass, false);
    bowLanternGlass.position.set(0, L.gunwaleY + 0.34 * S, L.halfL + 0.47 * S);
    chassisPivot.add(bowLanternCore, bowLanternGlass);
    bowLanternCoreGeo.dispose();
    bowLanternGlassGeo.dispose();

    const cleatGeo = makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 7, hSeg: 5, amp: 0.06, scaleY: 1.2, seed: 19 }));
    for (const [cz, xScale, idx] of [[L.cockpitFrontZ + 0.18 * S, 0.80, 1], [L.cockpitRearZ - 0.10 * S, 0.82, 2]]) {
        for (const sgn of [-1, 1]) {
            const cleat = makeMesh(`gumdrop_cleat_${idx}_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cleatGeo), matBrass);
            cleat.position.set(sgn * L.beamHalfW * xScale, L.gunwaleY + 0.075 * S, cz);
            cleat.rotation.y = (rand() - 0.5) * 0.4;
            chassisPivot.add(cleat);
        }
    }
    cleatGeo.dispose();

    const sternLanternCoreGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 52 });
    const sternLanternGlassGeo = makeSmoothBlob(0.078 * S, { wSeg: 10, hSeg: 8, amp: 0.03, seed: 53 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.beamHalfW * 0.48;
        const ly = L.gunwaleY + 0.12 * S;
        const lz = -L.halfL + 0.06 * S;
        makeStrutBetween(`stern_lantern_post_${tag}`, [lx, L.gunwaleY - 0.02 * S, lz], [lx, ly - 0.04 * S, lz], 0.018 * S, matBrass, { embed: 0.015 * S, parent: chassisPivot });
        const sCore = makeMesh(`stern_lantern_core_${tag}`, sternLanternCoreGeo, matGlow, false);
        sCore.position.set(lx, ly + 0.02 * S, lz);
        const sGlass = makeMesh(`stern_lantern_glass_${tag}`, sternLanternGlassGeo, matGlass, false);
        sGlass.position.set(lx, ly + 0.02 * S, lz);
        chassisPivot.add(sCore, sGlass);
    }
    sternLanternCoreGeo.dispose();
    sternLanternGlassGeo.dispose();

    const lifebuoyGeo = new THREE.TorusGeometry(0.17 * S, 0.052 * S, 8, 16);
    lifebuoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = makeMesh('port_gumdrop_lifebuoy', lifebuoyGeo, matCandy);
    lifebuoy.position.set(L.beamHalfW * 0.87, L.gunwaleY - 0.24 * S, L.cockpitRearZ - 0.02 * S);
    lifebuoy.rotation.z = -0.14;
    chassisPivot.add(lifebuoy);
    lifebuoyGeo.dispose();

    const sternPlaque = makeMesh('stern_nameplate_plaque', makeRoundedBox(0.68 * S, 0.22 * S, 0.045 * S, 0.012 * S, 1, 2.5), matChoco);
    sternPlaque.position.set(0, L.gunwaleY - 0.16 * S, -L.halfL + 0.015 * S);
    chassisPivot.add(sternPlaque);
    mountSurfaceDecal('decal_stern_name', sternPlaque, matNameplateDecal, [0.60 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045 });

    if (hasCandyCanopy) {
        const canopyW = L.beamHalfW * 1.72;
        const canopyD = (L.cockpitFrontZ - L.cockpitRearZ) * 0.88;
        const canopyZ = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5 - 0.04 * S;
        const postHalfX = canopyW * 0.44;
        const postHalfZ = canopyD * 0.42;

        for (const [px, pz, pIdx] of [
            [postHalfX, canopyZ + postHalfZ, 'fl'], [-postHalfX, canopyZ + postHalfZ, 'fr'],
            [postHalfX, canopyZ - postHalfZ, 'rl'], [-postHalfX, canopyZ - postHalfZ, 'rr']
        ]) {
            makeStrutBetween(`canopy_candy_post_${pIdx}`, [px, L.gunwaleY - 0.03 * S, pz], [px * 0.94, L.canopyY + 0.02 * S, pz], 0.032 * S, matCandy, { embed: 0.02 * S, parent: chassisPivot });
        }

        const roofGeo = makeFlaredRoof(canopyW + 0.12 * S, 0.34 * S, canopyD + 0.18 * S, 0.065 * S, 0.08 * S, { ridgeAxis: 'z' });
        const canopyRoof = markNamedPart(makeMesh('taffy_canopy_roof', roofGeo, matAwning));
        canopyRoof.position.set(0, L.canopyY, canopyZ);
        chassisPivot.add(canopyRoof);
        roofGeo.dispose();

        for (const sgn of [-1, 1]) {
            const valance = makeMesh(`canopy_frosting_valance_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.085 * S, canopyD + 0.14 * S, 0.025 * S, 2, 2.3), matFrosting);
            valance.position.set(sgn * (canopyW * 0.5 + 0.04 * S), L.canopyY - 0.02 * S, canopyZ);
            chassisPivot.add(valance);
        }

        const finialGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 1.15, seed: 64 });
        const finial = makeMesh('canopy_cherry_finial', finialGeo, matCandy);
        finial.position.set(0, L.canopyY + 0.40 * S, canopyZ);
        chassisPivot.add(finial);
        finialGeo.dispose();

        const lolliX = -postHalfX - 0.08 * S;
        const lolliZ = canopyZ + postHalfZ + 0.18 * S;
        const lolliPts = [
            [-postHalfX * 0.94, L.canopyY - 0.12 * S, canopyZ + postHalfZ],
            [lolliX, L.canopyY + 0.06 * S, lolliZ - 0.06 * S],
            [lolliX, L.canopyY - 0.06 * S, lolliZ]
        ];
        const lolliArmGeo = makeTaperedTube(lolliPts, [0.022 * S, 0.020 * S, 0.016 * S], 10, 8);
        chassisPivot.add(makeMesh('lollipop_lantern_arm', lolliArmGeo, matBrass));
        lolliArmGeo.dispose();

        const lolliCoreGeo = makeLatheProfile([[0, -0.03 * S], [0.09 * S, -0.03 * S], [0.09 * S, 0.03 * S], [0, 0.03 * S]], 14);
        lolliCoreGeo.rotateX(Math.PI * 0.5);
        const lolliCore = makeMesh('lollipop_lantern_core', lolliCoreGeo, matGlow, false);
        lolliCore.position.set(lolliX, L.canopyY - 0.14 * S, lolliZ);
        const lolliGlassGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleZ: 0.65, seed: 71 });
        const lolliGlass = makeMesh('lollipop_lantern_glass', lolliGlassGeo, matGlass, false);
        lolliGlass.position.set(lolliX, L.canopyY - 0.14 * S, lolliZ);
        chassisPivot.add(lolliCore, lolliGlass);
        lolliCoreGeo.dispose();
        lolliGlassGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, driverSeatY + 0.08 * S, driverSeatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.cockpitHalfW - 0.20 * S, L.floorY + 0.28 * S, passZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-(L.cockpitHalfW - 0.20 * S), L.floorY + 0.28 * S, passZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, lockerY + 0.14 * S, lockerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(hullMesh, { name: 'col_candy_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (hasCandyCanopy) {
        addAutoCollider(chassisPivot, { name: 'col_candy_boat_bounds', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rPaddle.toFixed(4)),
            wheelbase: Number((L.length * 0.55).toFixed(4)),
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4))
        }
    });
}