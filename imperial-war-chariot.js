// Asset: imperial_war_chariot | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Two-wheeled Greco-Roman war chariot with spoked scythe wheels, curved armored cab, and articulated yoke.

export const meta = {
    id: 'imperial_war_chariot',
    name: 'Imperial War Chariot',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hitchable_yoke', 'wheeled_carriage'],
    sceneTags: ['vehicle', 'chariot', 'greco_roman', 'ancient', 'war_chariot', 'stylized_hero'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'spartan_bronze', 'obsidian_legion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.85, step: 0.15 },
        hasScytheBlades: { type: 'boolean', group: 'structure', default: true },
        hasWarBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial War Chariot', values: { colorway: 'imperial_gold', accentColor: '', poleLength: 2.35, hasScytheBlades: true, hasWarBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arena Racing Chariot', values: { colorway: 'spartan_bronze', accentColor: '', poleLength: 1.95, hasScytheBlades: false, hasWarBanner: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Triumphal Scythe Chariot', values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', poleLength: 2.85, hasScytheBlades: true, hasWarBanner: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Torch Vanguard', values: { colorway: 'obsidian_legion', accentColor: '#FF9E2C', poleLength: 2.35, hasScytheBlades: true, hasWarBanner: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Legion Standard Bearer', values: { colorway: 'spartan_bronze', accentColor: '#C93B4B', poleLength: 2.50, hasScytheBlades: false, hasWarBanner: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_war_horse', 'roman_gladius_sword', 'legion_tower_shield', 'marble_colosseum_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeDiamondBlade,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'spartan_bronze', 'obsidian_legion'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleLength = clamp(options.poleLength, 1.95, 2.85, 2.35);
    const hasScytheBlades = options.hasScytheBlades !== undefined ? Boolean(options.hasScytheBlades) : true;
    const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleLength, hasScytheBlades, hasWarBanner, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_gold: { paint: '#B8323F', bronze: '#D4A24C', iron: '#3A414A', wood: '#8E5D34', woodDark: '#5B381E', cloth: '#C93B4B', leather: '#5A3A22', ember: '#FF9E2C' },
        spartan_bronze: { paint: '#8C2D2B', bronze: '#C48A3D', iron: '#32373F', wood: '#7C4E29', woodDark: '#4D2F18', cloth: '#A62828', leather: '#4B2F1B', ember: '#FF7B24' },
        obsidian_legion: { paint: '#2A2F3A', bronze: '#C8A85A', iron: '#252930', wood: '#69472C', woodDark: '#3E2716', cloth: '#8B2635', leather: '#3B281B', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        rWheel: 0.62 * S,
        tireW: 0.11 * S,
        rHub: 0.135 * S,
        rSpoke: 0.028 * S,
        trackHalfW: 0.94 * S,
        axleZ: 0.0,
        deckY: 0.69 * S,
        cabHalfW: 0.64 * S,
        cabFrontZ: 0.72 * S,
        cabRearZ: -0.68 * S,
        cabFrontH: 0.96 * S,
        cabRearH: 0.60 * S,
        poleLen: poleLength * S,
        yokeY: 1.16 * S,
        yokeZ: (0.72 + poleLength - 0.24) * S,
        yokeHalfW: 0.84 * S,
        rShield: 0.30 * S,
        rBrazier: 0.095 * S
    });

    const matPaint = makeMat('mat_chariot_paint', 'primary_surface', { color: pal.paint, roughness: 0.38, metalness: 0.10, hdrClearcoat: 0.55 });
    const matBronze = makeMat('mat_chariot_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_chariot_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matWood = makeMat('mat_chariot_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_chariot_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_chariot_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_chariot_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matWheelBronze = makeMat('mat_wheel_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_chariot_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25, nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('decal_front_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.paint;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = 18;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 6;
        ctx.strokeRect(46, 46, w - 92, h - 92);
        const cx = w * 0.5;
        const cy = h * 0.48;
        ctx.strokeStyle = '#F3D078';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.26, Math.PI * 0.18, Math.PI * 0.82);
        ctx.stroke();
        ctx.fillStyle = '#F3D078';
        for (let i = -3; i <= 3; i++) {
            const ang = -Math.PI * 0.5 + i * 0.26;
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * w * 0.20, cy + Math.sin(ang) * w * 0.20);
            ctx.rotate(ang + Math.PI * 0.5);
            ctx.fillRect(-10, -48, 20, 96);
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, h * 0.82, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });

    const matBucklerDecal = makeCanvasDecal('decal_buckler_laurel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.paint;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F3D078';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 8;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * w * 0.18);
            ctx.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    const matBannerDecal = makeCanvasDecal('decal_vexillum_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F3D078';
        ctx.lineWidth = 16;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        const cx = w * 0.5;
        ctx.fillStyle = '#F3D078';
        ctx.beginPath();
        ctx.arc(cx, h * 0.36, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, h * 0.36, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LEG X', cx, h * 0.74, w * 0.76);
    }, { width: 256, height: 384, roughness: 0.84, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_chariot_paint) matByName.mat_chariot_paint.color.set(p.paint);
        if (matByName.mat_chariot_bronze) matByName.mat_chariot_bronze.color.set(p.bronze);
        if (matByName.mat_wheel_bronze) matByName.mat_wheel_bronze.color.set(p.bronze);
        if (matByName.mat_chariot_iron) matByName.mat_chariot_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_chariot_wood) matByName.mat_chariot_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_chariot_wood_dark) matByName.mat_chariot_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chariot_cloth) matByName.mat_chariot_cloth.color.set(p.cloth);
        if (matByName.mat_chariot_leather) matByName.mat_chariot_leather.color.set(p.leather);
        if (matByName.mat_chariot_ember) {
            matByName.mat_chariot_ember.color.set(ex);
            setDayEmissive(matByName.mat_chariot_ember, ex, 0.25);
            setNightEmissive(matByName.mat_chariot_ember, ex, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const cabGroup = makeGroup('chariot_cab_group');
    chassisPivot.add(cabGroup);

    // 1. Heavy Oak Axle Beam & Undercarriage Deck
    const axleBeam = markNamedPart(makeMesh('axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.04, 0.13 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matWoodDark));
    axleBeam.position.set(0, L.rWheel, L.axleZ);
    chassisPivot.add(axleBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clampBand = makeMesh(`axle_clamp_${tag}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.17 * S, 0.015 * S, 2, 2.5), matIron);
        clampBand.position.set(sgn * (L.cabHalfW - 0.12 * S), L.rWheel + 0.01 * S, L.axleZ);
        chassisPivot.add(clampBand);
        makeStrutBetween(`deck_stringer_${tag}`, [sgn * (L.cabHalfW - 0.14 * S), L.deckY - 0.04 * S, L.cabRearZ + 0.06 * S], [sgn * (L.cabHalfW - 0.14 * S), L.deckY - 0.04 * S, L.cabFrontZ - 0.14 * S], 0.036 * S, matWoodDark, { parent: cabGroup });
    }

    const plankCount = 5;
    const plankSpanW = L.cabHalfW * 1.92;
    const plankW = (plankSpanW / plankCount) - 0.012 * S;
    for (let i = 0; i < plankCount; i++) {
        const px = -plankSpanW * 0.5 + (i + 0.5) * (plankSpanW / plankCount);
        const edgeFrac = Math.abs(px) / L.cabHalfW;
        const pLen = (L.cabFrontZ - L.cabRearZ) * (1.0 - edgeFrac * edgeFrac * 0.18);
        const pZ = L.cabRearZ + pLen * 0.5;
        const plank = makeMesh(`deck_plank_${i + 1}`, makeRoundedBox(plankW, 0.055 * S, pLen, 0.010 * S, 1, 2.5), i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY, pZ);
        cabGroup.add(plank);
    }

    const deckMat = makeMesh('deck_leather_mat', makeRoundedBox(L.cabHalfW * 1.48, 0.018 * S, (L.cabFrontZ - L.cabRearZ) * 0.72, 0.008 * S, 1, 2.6), matLeather);
    deckMat.position.set(0, L.deckY + 0.034 * S, -0.04 * S);
    cabGroup.add(deckMat);

    const rearStep = makeMesh('rear_step_bar', makeRoundedBox(L.cabHalfW * 1.88, 0.055 * S, 0.095 * S, 0.014 * S, 2, 2.5), matBronze);
    rearStep.position.set(0, L.deckY - 0.005 * S, L.cabRearZ - 0.035 * S);
    cabGroup.add(rearStep);

    // 2. Curved U-Shaped Armored Chariot Breastwork
    const wallPts = [];
    const wallStations = [];
    const topRailPts = [];
    const botTrimPts = [];
    const segCount = 14;
    for (let i = 0; i <= segCount; i++) {
        const u = i / segCount;
        let wx = 0;
        let wz = 0;
        if (u < 0.25) {
            const k = u / 0.25;
            wx = -L.cabHalfW;
            wz = L.cabRearZ + k * (0.14 * S - L.cabRearZ);
        } else if (u <= 0.75) {
            const ang = Math.PI - ((u - 0.25) / 0.5) * Math.PI;
            wx = Math.cos(ang) * L.cabHalfW;
            wz = 0.14 * S + Math.sin(ang) * (L.cabFrontZ - 0.14 * S);
        } else {
            const k = (u - 0.75) / 0.25;
            wx = L.cabHalfW;
            wz = 0.14 * S + k * (L.cabRearZ - 0.14 * S);
        }
        const frontBias = Math.sin(u * Math.PI);
        const hAtU = L.cabRearH + (L.cabFrontH - L.cabRearH) * Math.pow(frontBias, 0.75);
        wallPts.push([wx, L.deckY + hAtU * 0.5 - 0.015 * S, wz]);
        wallStations.push({ t: u, profile: 'rect', scaleX: hAtU * 0.5, scaleY: 0.045 * S });
        topRailPts.push([wx, L.deckY + hAtU - 0.008 * S, wz]);
        botTrimPts.push([wx * 1.055, L.deckY + 0.048 * S, wz > 0.14 * S ? 0.14 * S + (wz - 0.14 * S) * 1.055 : wz]);
    }

    const breastworkGeo = makeLoftSurface(wallPts, wallStations, { tubularSeg: 28, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false });
    cabGroup.add(markNamedPart(makeMesh('chariot_breastwork', bakeConvexEdgeHighlight(breastworkGeo), matPaint)));
    breastworkGeo.dispose();

    const topRailGeo = makeTaperedTube(topRailPts, 0.038 * S, 28, 10, { profile: 'round', capEnds: true });
    cabGroup.add(markNamedPart(makeMesh('chariot_top_handrail', topRailGeo, matBronze)));
    topRailGeo.dispose();

    const botTrimGeo = makeTaperedTube(botTrimPts, 0.036 * S, 28, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
    cabGroup.add(makeMesh('chariot_bottom_trim', botTrimGeo, matBronze));
    botTrimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_grip_post_${tag}`, [sgn * L.cabHalfW, L.deckY - 0.01 * S, L.cabRearZ], [sgn * L.cabHalfW, L.deckY + L.cabRearH + 0.01 * S, L.cabRearZ], 0.034 * S, matBronze, { parent: cabGroup });
        for (const [idx, pz] of [[-0.40 * S], [0.06 * S]].entries()) {
            const pilaster = makeMesh(`side_pilaster_${tag}_${idx + 1}`, makeRoundedBox(0.036 * S, L.cabRearH * 0.92, 0.065 * S, 0.010 * S, 1, 2.4), matBronze);
            pilaster.position.set(sgn * (L.cabHalfW + 0.042 * S), L.deckY + L.cabRearH * 0.48, pz);
            cabGroup.add(pilaster);
            for (const ry of [0.16 * S, 0.48 * S]) {
                const rivet = makeMesh(`side_rivet_${tag}_${idx + 1}_${ry > 0.3 * S ? 't' : 'b'}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, amp: 0 }), matBronze);
                rivet.position.set(sgn * (L.cabHalfW + 0.056 * S), L.deckY + ry, pz);
                cabGroup.add(rivet);
            }
        }
    }

    // Front Imperial Shield Plaque & 512px Heraldry Decal
    const frontCrest = markNamedPart(makeMesh('front_crest_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.58 * S, 0.058 * S, 0.016 * S, 2, 2.5)), matBronze));
    frontCrest.position.set(0, L.deckY + L.cabFrontH * 0.50, L.cabFrontZ + 0.036 * S);
    cabGroup.add(frontCrest);
    mountSurfaceDecal('front_crest_decal', frontCrest, matFrontDecal, [0.46 * S, 0.48 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cabGroup });

    // Interior Rein Cleat Bar (Back-3/4 & Top-Down Detail)
    const reinBar = makeMesh('interior_rein_bar', makeRoundedBox(0.46 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.5), matBronze);
    reinBar.position.set(0, L.deckY + L.cabFrontH * 0.72, L.cabFrontZ - 0.08 * S);
    cabGroup.add(reinBar);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`rein_cleat_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.09 * S, 0.065 * S, 0.010 * S, 1, 2.4), matBronze);
        horn.position.set(sgn * 0.16 * S, L.deckY + L.cabFrontH * 0.74, L.cabFrontZ - 0.11 * S);
        cabGroup.add(horn);
    }

    // 3. Asymmetric Hero Accents: Right Buckler + Javelin Quiver & Left Legion Banner
    const bucklerGeo = makeLatheProfile([
        [0, 0], [L.rShield * 0.94, 0], [L.rShield, 0.025 * S], [L.rShield * 0.88, 0.068 * S], [0, 0.088 * S]
    ], 18);
    bucklerGeo.rotateZ(Math.PI * 0.5);
    const sideBuckler = markNamedPart(makeMesh('side_buckler_shield', bucklerGeo, matBronze));
    sideBuckler.position.set(-(L.cabHalfW + 0.048 * S), L.deckY + L.cabRearH * 0.52, -0.16 * S);
    cabGroup.add(sideBuckler);
    bucklerGeo.dispose();

    const bucklerUmbo = makeMesh('side_buckler_umbo', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.7 }), matIron);
    bucklerUmbo.position.set(-(L.cabHalfW + 0.132 * S), L.deckY + L.cabRearH * 0.52, -0.16 * S);
    cabGroup.add(bucklerUmbo);
    mountSurfaceDecal('side_buckler_decal', sideBuckler, matBucklerDecal, [L.rShield * 1.65, L.rShield * 1.65], { face: '-x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: cabGroup });

    const quiverGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.088 * S, 0.46 * S], [0.072 * S, 0.48 * S], [0, 0.46 * S]], 12);
    const quiver = makeMesh('javelin_quiver', quiverGeo, matLeather);
    quiver.position.set(-(L.cabHalfW - 0.13 * S), L.deckY + 0.06 * S, L.cabRearZ + 0.18 * S);
    quiver.rotation.set(-0.18, 0, 0.14);
    cabGroup.add(quiver);
    quiverGeo.dispose();

    const tipGeo = makeDiamondBlade(0.14 * S, 0.018 * S, 0.028 * S, 0.012 * S, 0.25);
    for (let j = 0; j < 3; j++) {
        const jOffX = (j - 1) * 0.032 * S;
        const jOffZ = (j === 1 ? 0.024 : -0.016) * S;
        const jBase = [-(L.cabHalfW - 0.13 * S) + jOffX, L.deckY + 0.18 * S, L.cabRearZ + 0.18 * S + jOffZ];
        const jTop = [jBase[0] - 0.11 * S, jBase[1] + 0.92 * S, jBase[2] - 0.14 * S];
        makeStrutBetween(`war_javelin_shaft_${j + 1}`, jBase, jTop, 0.014 * S, matWood, { parent: cabGroup });
        const tip = makeMesh(`war_javelin_tip_${j + 1}`, tipGeo, matBronze);
        tip.position.set(jTop[0], jTop[1], jTop[2]);
        tip.rotation.set(-0.16, 0, 0.12);
        cabGroup.add(tip);
    }
    tipGeo.dispose();

    if (hasWarBanner) {
        const bannerPivot = markNamedPart(mountPivotAtLocal('banner_pivot', chassisPivot, [L.cabHalfW + 0.055 * S, L.deckY + L.cabRearH * 0.45, L.cabRearZ + 0.06 * S], {
            role: 'cloth_sway', axes: ['x', 'z'], limitsDeg: { x: [-16, 16], z: [-12, 12] }
        }));
        makeStrutBetween('banner_pole', [0, -0.28 * S, 0], [0, 1.56 * S, 0], 0.022 * S, matBronze, { parent: bannerPivot });
        const crossBar = makeMesh('banner_crossbar', makeRoundedBox(0.60 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.4), matBronze);
        crossBar.position.set(0, 1.38 * S, 0);
        bannerPivot.add(crossBar);
        const finialGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.02 * S], [0.026 * S, 0.09 * S], [0.062 * S, 0.16 * S], [0, 0.24 * S]], 10);
        const finial = makeMesh('banner_eagle_finial', finialGeo, matBronze);
        finial.position.set(0, 1.54 * S, 0);
        bannerPivot.add(finial);
        finialGeo.dispose();

        const clothGeo = makeSubdividedSheet(0.52 * S, 0.78 * S, 0.014 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: -0.08 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('banner_vexillum_cloth', clothGeo, matCloth));
        bannerCloth.position.set(0, 1.36 * S, -0.02 * S);
        bannerCloth.receiveShadow = false;
        bannerPivot.add(bannerCloth);
        clothGeo.dispose();
        mountSurfaceDecal('banner_crest_decal', bannerCloth, matBannerDecal, [0.42 * S, 0.62 * S], { face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bannerPivot });
    }

    // 4. Twin Front Corner Fire Braziers (Night Accent <= 10%)
    const cupGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [L.rBrazier * 0.72, 0.05 * S], [L.rBrazier, 0.13 * S], [L.rBrazier * 0.82, 0.135 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.cabHalfW + 0.065 * S);
        const by = L.deckY + L.cabFrontH * 0.76;
        const bz = L.cabFrontZ - 0.14 * S;
        makeStrutBetween(`brazier_bracket_${tag}`, [sgn * (L.cabHalfW - 0.02 * S), by - 0.14 * S, bz], [bx, by + 0.02 * S, bz], 0.020 * S, matIron, { parent: chassisPivot });
        const cup = makeMesh(`brazier_cup_${tag}`, cupGeo, matBronze);
        cup.position.set(bx, by, bz);
        chassisPivot.add(cup);
        const ember = makeMesh(`brazier_ember_${tag}`, makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.0, scaleY: 1.25, seed: sgn > 0 ? 11 : 23 }), matEmber, false);
        ember.position.set(bx, by + 0.145 * S, bz);
        chassisPivot.add(ember);
    }
    cupGeo.dispose();

    // 5. Sweeping S-Curved Draft Pole & Articulated Horse Yoke
    const polePts = [
        [0, L.rWheel - 0.02 * S, -0.08 * S],
        [0, L.rWheel + 0.06 * S, L.cabFrontZ * 0.85],
        [0, L.rWheel + 0.28 * S, L.cabFrontZ + L.poleLen * 0.36],
        [0, L.yokeY - 0.08 * S, L.cabFrontZ + L.poleLen * 0.76],
        [0, L.yokeY + 0.02 * S, L.cabFrontZ + L.poleLen]
    ];
    const poleGeo = makeTaperedTube(polePts, [0.056 * S, 0.052 * S, 0.048 * S, 0.044 * S, 0.036 * S], 24, 10, { profile: 'round', capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('draft_pole', poleGeo, matWood)));
    poleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`pole_brace_${tag}`, [sgn * 0.36 * S, L.deckY + 0.22 * S, L.cabFrontZ - 0.04 * S], [0, L.rWheel + 0.24 * S, L.cabFrontZ + L.poleLen * 0.32], 0.022 * S, matIron, { parent: chassisPivot });
    }

    const poleTipGeo = makeLatheProfile([[0, 0], [0.046 * S, 0.02 * S], [0.058 * S, 0.12 * S], [0.040 * S, 0.20 * S], [0, 0.26 * S]], 10);
    poleTipGeo.rotateX(Math.PI * 0.5);
    const poleFinial = makeMesh('pole_bronze_finial', poleTipGeo, matBronze);
    poleFinial.position.set(0, L.yokeY + 0.02 * S, L.cabFrontZ + L.poleLen - 0.02 * S);
    chassisPivot.add(poleFinial);
    poleTipGeo.dispose();

    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', chassisPivot, [0, L.yokeY, L.yokeZ], {
        role: 'hitch_yoke', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-28, 28] }
    }));

    const yokePts = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const x = -L.yokeHalfW + u * (L.yokeHalfW * 2);
        const arch = Math.sin(Math.abs(x / L.yokeHalfW) * Math.PI) * 0.11 * S;
        const sweepZ = -Math.pow(x / L.yokeHalfW, 2) * 0.08 * S;
        yokePts.push([x, arch, sweepZ]);
    }
    const yokeGeo = makeTaperedTube(yokePts, 0.044 * S, 24, 10, { profile: 'round', capEnds: true });
    yokePivot.add(markNamedPart(makeMesh('horse_yoke_bar', yokeGeo, matWoodDark)));
    yokeGeo.dispose();

    const hitchCollar = makeMesh('yoke_hitch_collar', makeRoundedBox(0.16 * S, 0.14 * S, 0.15 * S, 0.02 * S, 2, 2.5), matBronze);
    yokePivot.add(hitchCollar);

    const terretGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`yoke_neck_pad_${tag}`, makeRoundedBox(0.32 * S, 0.068 * S, 0.13 * S, 0.024 * S, 2, 2.4), matLeather);
        pad.position.set(sgn * L.yokeHalfW * 0.52, 0.04 * S, -0.02 * S);
        yokePivot.add(pad);
        for (const [rIdx, rxFrac] of [[1, 0.30], [2, 0.76]]) {
            const ring = makeMesh(`yoke_terret_${tag}_${rIdx}`, terretGeo, matBronze);
            ring.position.set(sgn * L.yokeHalfW * rxFrac, 0.135 * S, -0.02 * S);
            yokePivot.add(ring);
        }
    }
    terretGeo.dispose();

    // 6. Twin Spoked War Wheels (with Optional Bronze Scythe Blades)
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.048 * S, 0.042 * S, 8, 28);
    felloeGeo.rotateY(Math.PI * 0.5);
    felloeGeo.scale(1.15, 1.0, 1.0);

    const tireBandGeo = new THREE.TorusGeometry(L.rWheel - 0.014 * S, 0.018 * S, 6, 28);
    tireBandGeo.rotateY(Math.PI * 0.5);
    tireBandGeo.scale(2.8, 1.0, 1.0);

    const scythePts = [
        [0, -0.045 * S], [0.22 * S, -0.055 * S], [0.46 * S, -0.025 * S], [0.62 * S, 0.075 * S],
        [0.44 * S, 0.032 * S], [0.20 * S, 0.030 * S], [0, 0.045 * S]
    ];
    const scytheGeo = makeBeveledExtrude(scythePts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        wPivot.add(markNamedPart(makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood)));
        wPivot.add(makeMesh(`wheel_tire_band_${side}`, tireBandGeo, matWheelIron));

        const hubGeo = makeLatheProfile([
            [0, -0.14 * S], [L.rHub * 0.72, -0.14 * S], [L.rHub, -0.06 * S],
            [L.rHub, 0.06 * S], [L.rHub * 0.76, 0.15 * S], [0, 0.16 * S]
        ], 14);
        hubGeo.rotateZ(-sgn * Math.PI * 0.5);
        wPivot.add(markNamedPart(makeMesh(`wheel_hub_${side}`, hubGeo, matWheelBronze)));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.052 * S, 0.06 * S], [0, 0.09 * S]], 10);
        capGeo.rotateZ(-sgn * Math.PI * 0.5);
        const hubCap = makeMesh(`wheel_hub_cap_${side}`, capGeo, matWheelIron);
        hubCap.position.set(sgn * 0.14 * S, 0, 0);
        wPivot.add(hubCap);
        capGeo.dispose();

        const spokeCount = 8;
        for (let k = 0; k < spokeCount; k++) {
            const ang = (k / spokeCount) * Math.PI * 2;
            const yEnd = Math.cos(ang) * (L.rWheel - 0.055 * S);
            const zEnd = Math.sin(ang) * (L.rWheel - 0.055 * S);
            makeStrutBetween(`wheel_spoke_${side}_${k + 1}`, [0, Math.cos(ang) * 0.07 * S, Math.sin(ang) * 0.07 * S], [0, yEnd, zEnd], L.rSpoke, matWheelWood, { parent: wPivot });
        }

        if (hasScytheBlades) {
            const collar = makeMesh(`scythe_collar_${side}`, makeRoundedBox(0.065 * S, 0.14 * S, 0.14 * S, 0.016 * S, 2, 2.4), matWheelBronze);
            collar.position.set(sgn * 0.17 * S, 0, 0);
            wPivot.add(collar);
            for (const [bIdx, rotX] of [[1, 0], [2, Math.PI]]) {
                const blade = makeMesh(`wheel_scythe_${side}_${bIdx}`, scytheGeo, matWheelBronze);
                blade.position.set(sgn * 0.19 * S, 0, 0);
                blade.rotation.set(rotX, sgn > 0 ? 0 : Math.PI, 0);
                wPivot.add(blade);
            }
        }
    }
    felloeGeo.dispose();
    tireBandGeo.dispose();
    scytheGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.04 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', yokePivot, [0, 0.10 * S, -0.02 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('quiver_slot', chassisPivot, [-(L.cabHalfW - 0.13 * S), L.deckY + 0.42 * S, L.cabRearZ + 0.18 * S], [0, 0, 0], { accepts: ['ammo_quiver'] });

    addAutoCollider(cabGroup, { name: 'col_chariot_cab', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_pole', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheel + 0.28 * S, L.cabFrontZ + L.poleLen * 0.48],
        halfExtents: [0.14 * S, 0.16 * S, L.poleLen * 0.50], rot: [-0.20, 0, 0], layer: 'vehicle'
    });
    addCollider({
        name: 'col_yoke_bar', type: 'box', parentNode: yokePivot,
        center: [0, 0.04 * S, -0.02 * S], halfExtents: [L.yokeHalfW, 0.14 * S, 0.14 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.yokeZ - L.axleZ).toFixed(4))
        }
    });
}