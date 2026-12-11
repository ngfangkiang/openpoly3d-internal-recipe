// Asset: rts_patrol_ship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Hero-stylized RTS naval patrol gunboat with sculpted V-hull, 3-sided glazed bridge, bow autocannon turret, and articulated aft missile pod.
export const meta = {
    id: 'rts_patrol_ship',
    name: 'RTS Patrol Ship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'combat_turret', 'openable_hatch'],
    sceneTags: ['naval', 'patrol_ship', 'gunboat', 'rts', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'coast_guard', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.2 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Patrol', values: { colorway: 'naval_slate', accentColor: '', hullLength: 4.8, hasMissilePod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fast Scout Boat', values: { colorway: 'coast_guard', accentColor: '', hullLength: 4.2, hasMissilePod: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunboat Armed', values: { colorway: 'naval_slate', accentColor: '', hullLength: 5.4, hasMissilePod: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', hullLength: 5.0, hasMissilePod: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coast Guard Cutter', values: { colorway: 'coast_guard', accentColor: '#FF9E2C', hullLength: 4.6, hasMissilePod: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_naval_dockyard', 'rts_amphibious_apc', 'rts_coastal_radar_tower', 'rts_naval_command_barge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildElevatedTurret, buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'coast_guard', 'stealth_obsidian'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.2, 5.4, 4.8);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissilePod, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#5E6B78', lowerHull: '#9E3238', deck: '#3E4650', trim: '#252B33',
            superstructure: '#7C8A98', metal: '#A8B5C2', brass: '#D4A24C', stripe: '#F4A236', glow: '#00E5FF', code: 'PT-07'
        },
        coast_guard: {
            hull: '#EEF4FA', lowerHull: '#C93B4B', deck: '#47525E', trim: '#232931',
            superstructure: '#F6FAFF', metal: '#B8C4D0', brass: '#D4A24C', stripe: '#E8532A', glow: '#FF9E2C', code: 'CG-14'
        },
        stealth_obsidian: {
            hull: '#2E3440', lowerHull: '#5C262E', deck: '#20252E', trim: '#171B22',
            superstructure: '#3C4452', metal: '#7E8A98', brass: '#C49A48', stripe: '#00E5FF', glow: '#00E5FF', code: 'ST-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = hullLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        beam: 1.96 * S,
        halfBeam: 0.98 * S,
        keelY: 0.0,
        waterlineY: 0.36 * S,
        deckY: 0.86 * S,
        gunwaleY: 0.96 * S,
        bridgeFrontZ: 0.36 * S,
        bridgeRearZ: -0.78 * S,
        bridgeHalfW: 0.64 * S,
        bridgeCoamingY: 1.24 * S,
        bridgeRoofY: 1.88 * S,
        turretZ: Math.min(halfL - 1.12 * S, 1.28 * S),
        aftPodZ: -halfL + 0.88 * S,
        rProp: 0.16 * S,
        rMast: 0.026 * S,
        rBarrel: 0.036 * S,
        rBuoy: 0.14 * S,
        hasMissilePod: hasMissilePod ? 1 : 0
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.32, metalness: 0.18, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matLowerHull = makeMat('mat_ship_lower_hull', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSuper = makeMat('mat_ship_superstructure', 'primary_surface', {
        color: pal.superstructure, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.50, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_ship_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_ship_dark_metal', 'metal_hardware', {
        color: '#3A424D', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBuoy = makeMat('mat_ship_buoy', 'cloth_accent', {
        color: '#E8532A', roughness: 0.52, metalness: 0.04
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_ship_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#2EE676', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE676', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('decal_hull_pennant', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.18);
        ctx.lineTo(w * 0.24, h * 0.18);
        ctx.lineTo(w * 0.16, h * 0.82);
        ctx.lineTo(w * 0.02, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F6FAFF';
        ctx.font = `bold ${Math.round(h * 0.56)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.28, h * 0.52, w * 0.68);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.06, transparent: true });

    const matRadarScreen = makeCanvasDecal('decal_bridge_radar', (ctx, w, h) => {
        ctx.fillStyle = '#091B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        const cx = w * 0.36;
        const cy = h * 0.5;
        for (const r of [h * 0.14, h * 0.28, h * 0.40]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + h * 0.36, cy - h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx + h * 0.16, cy - h * 0.12, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8F2FF';
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('RADAR ACTIVE', w * 0.64, h * 0.28, w * 0.32);
        ctx.fillText('SPD 28 KT', w * 0.64, h * 0.48, w * 0.32);
        ctx.fillText('HDG 042 N', w * 0.64, h * 0.68, w * 0.32);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.04, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDeckEmblem = makeCanvasDecal('decal_deck_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF4FA';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + 4, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower_hull) matByName.mat_ship_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ship_superstructure) matByName.mat_ship_superstructure.color.set(p.superstructure);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_metal) matByName.mat_ship_metal.color.set(p.metal);
        if (matByName.mat_ship_glow) {
            matByName.mat_ship_glow.color.set(gx);
            setDayEmissive(matByName.mat_ship_glow, gx, 0.28);
            setNightEmissive(matByName.mat_ship_glow, gx, 1.55);
        }
        if (matByName.decal_bridge_radar) {
            setDayEmissive(matByName.decal_bridge_radar, gx, 0.32);
            setNightEmissive(matByName.decal_bridge_radar, gx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullZFracs = [0.0, 0.22, 0.50, 0.74, 0.90, 1.0];
    const hullPath = hullZFracs.map((t) => [0, 0, -L.halfL + t * L.length]);
    const lowerWidths = [0.76, 0.88, 0.94, 0.72, 0.32, 0.045];
    const upperChineWidths = [0.78, 0.90, 0.96, 0.75, 0.35, 0.055];
    const upperDeckWidths = [0.84, 0.96, 1.00, 0.84, 0.46, 0.065];
    const keelLift = [0.06, 0.0, 0.0, 0.02, 0.14, 0.32];
    const deckSheer = [0.0, 0.0, 0.02, 0.06, 0.12, 0.18];

    const lowerStations = hullZFracs.map((t, i) => {
        const wTop = lowerWidths[i] * L.halfBeam;
        const wMid = wTop * 0.68;
        const yB = L.keelY + keelLift[i] * S;
        const yM = yB + (L.waterlineY - yB) * 0.45;
        const yT = L.waterlineY;
        return {
            t,
            profile: [
                [0, yB], [wMid, yM], [wTop, yT], [0, yT], [-wTop, yT], [-wMid, yM]
            ],
            scaleX: 1,
            scaleY: 1
        };
    });
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('ship_lower_hull', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const upperStations = hullZFracs.map((t, i) => {
        const wBot = upperChineWidths[i] * L.halfBeam;
        const wTop = upperDeckWidths[i] * L.halfBeam;
        const yB = L.waterlineY - 0.008 * S;
        const yT = L.deckY + deckSheer[i] * S;
        const yMid = (yB + yT) * 0.52;
        const wMid = (wBot + wTop) * 0.51;
        return {
            t,
            profile: [
                [0, yB], [wBot, yB], [wMid, yMid], [wTop, yT], [0, yT], [-wTop, yT], [-wMid, yMid], [-wBot, yB]
            ],
            scaleX: 1,
            scaleY: 1
        };
    });
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const upperHullMesh = markNamedPart(makeMesh('ship_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const deckPlate = makeMesh('ship_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.84, 0.05 * S, L.length * 0.80, 0.015 * S, 2, 2.5)), matDeck);
    deckPlate.position.set(0, L.deckY + 0.018 * S, -0.18 * S);
    chassisPivot.add(deckPlate);

    const bowStem = makeMesh('bow_ram_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.56 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    bowStem.rotation.x = 0.26;
    bowStem.position.set(0, L.deckY - 0.14 * S, L.halfL - 0.08 * S);
    const sternBumper = makeMesh('stern_transom_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.82, 0.11 * S, 0.12 * S, 0.025 * S, 2, 2.4)), matTrim);
    sternBumper.position.set(0, L.deckY - 0.04 * S, -L.halfL - 0.02 * S);
    const swimPlatform = makeMesh('stern_swim_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.72, 0.07 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matDeck);
    swimPlatform.position.set(0, L.waterlineY + 0.09 * S, -L.halfL - 0.10 * S);
    chassisPivot.add(bowStem, sternBumper, swimPlatform);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gunwale = makeMesh(`gunwale_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.12 * S, L.length * 0.72, 0.018 * S, 2, 2.5)), matSuper);
        gunwale.position.set(sgn * (L.halfBeam * 0.90), L.deckY + 0.06 * S, -0.20 * S);
        const chineRail = makeMesh(`chine_spray_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.06 * S, L.length * 0.68, 0.014 * S, 2, 2.5)), matTrim);
        chineRail.position.set(sgn * (L.halfBeam * 0.96), L.waterlineY + 0.04 * S, -0.14 * S);
        chassisPivot.add(gunwale, chineRail);

        for (const [fi, fz] of [-0.95, 0.15].entries()) {
            const fender = makeMesh(`side_fender_${tag}_${fi + 1}`, makeRoundedBox(0.09 * S, 0.18 * S, 0.34 * S, 0.032 * S, 2, 2.4), matTrim);
            fender.position.set(sgn * (L.halfBeam * 0.98), L.deckY - 0.16 * S, fz * S);
            chassisPivot.add(fender);
        }

        const decalPlate = makeMesh(`hull_number_plate_${tag}`, makeRoundedBox(0.025 * S, 0.24 * S, 0.76 * S, 0.005 * S, 1, 2.6), matHull);
        decalPlate.position.set(sgn * (L.halfBeam * 0.92), L.deckY - 0.14 * S, 0.88 * S);
        decalPlate.rotation.y = sgn * -0.16;
        chassisPivot.add(decalPlate);
        mountSurfaceDecal(`hull_pennant_decal_${tag}`, decalPlate, matHullDecal, [0.70 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });

        for (const [ci, cz] of [L.halfL - 0.78 * S, -L.halfL + 0.34 * S].entries()) {
            const cleat = makeMesh(`mooring_cleat_${tag}_${ci + 1}`, makeRoundedBox(0.07 * S, 0.06 * S, 0.18 * S, 0.012 * S, 1, 2.6), matMetal);
            cleat.position.set(sgn * (L.halfBeam * 0.76), L.deckY + 0.07 * S, cz);
            chassisPivot.add(cleat);
        }
    }

    const winchBase = makeMesh('bow_anchor_winch', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matDarkMetal);
    winchBase.position.set(0, L.deckY + 0.14 * S, L.halfL - 0.56 * S);
    const winchDrumGeo = makeLatheProfile([[0, -0.11 * S], [0.065 * S, -0.11 * S], [0.065 * S, 0.11 * S], [0, 0.11 * S]], 10);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('bow_winch_drum', winchDrumGeo, matMetal);
    winchDrum.position.set(0, L.deckY + 0.18 * S, L.halfL - 0.56 * S);
    winchDrumGeo.dispose();
    chassisPivot.add(winchBase, winchDrum);

    const bridgeLen = L.bridgeFrontZ - L.bridgeRearZ;
    const bridgeCenterZ = (L.bridgeFrontZ + L.bridgeRearZ) * 0.5;
    const bridgeCoaming = markNamedPart(makeMesh(
        'bridge_coaming_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 2.0, L.bridgeCoamingY - L.deckY + 0.04 * S, bridgeLen, 0.045 * S, 2, 2.4)),
        matSuper
    ));
    bridgeCoaming.position.set(0, (L.bridgeCoamingY + L.deckY) * 0.5 - 0.01 * S, bridgeCenterZ);
    chassisPivot.add(bridgeCoaming);

    const bridgeFloor = makeMesh('bridge_interior_floor', makeRoundedBox(L.bridgeHalfW * 1.82, 0.06 * S, bridgeLen * 0.88, 0.01 * S, 1, 2.6), matDeck);
    bridgeFloor.position.set(0, L.bridgeCoamingY - 0.02 * S, bridgeCenterZ);
    const rearBulkhead = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 1.88, L.bridgeRoofY - L.bridgeCoamingY + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5)), matSuper);
    rearBulkhead.position.set(0, (L.bridgeRoofY + L.bridgeCoamingY) * 0.5, L.bridgeRearZ + 0.07 * S);
    const bridgeDoor = makeMesh('bridge_rear_hatch', makeRecessedPanel(0.46 * S, 0.54 * S, 0.07 * S, 0.032 * S, 0.038 * S, 0.008 * S, { upAxis: '-z' }), matDarkMetal);
    bridgeDoor.position.set(-0.16 * S, L.bridgeCoamingY + 0.28 * S, L.bridgeRearZ - 0.006 * S);
    chassisPivot.add(bridgeFloor, rearBulkhead, bridgeDoor);

    const lifebuoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.042 * S, 8, 16);
    const lifebuoy = makeMesh('bridge_lifebuoy_r', lifebuoyGeo, matBuoy);
    lifebuoy.position.set(0.36 * S, L.bridgeCoamingY + 0.24 * S, L.bridgeRearZ - 0.036 * S);
    lifebuoyGeo.dispose();
    chassisPivot.add(lifebuoy);

    const pillarH = L.bridgeRoofY - L.bridgeCoamingY;
    const roofHalfW = L.bridgeHalfW * 0.88;
    const roofFrontZ = L.bridgeFrontZ - 0.14 * S;
    const roofRearZ = L.bridgeRearZ + 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bridge_pillar_f_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), L.bridgeCoamingY, L.bridgeFrontZ - 0.06 * S], [sgn * (roofHalfW - 0.05 * S), L.bridgeRoofY, roofFrontZ + 0.04 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_pillar_r_${tag}`, [sgn * (L.bridgeHalfW - 0.06 * S), L.bridgeCoamingY, L.bridgeRearZ + 0.09 * S], [sgn * (roofHalfW - 0.05 * S), L.bridgeRoofY, roofRearZ + 0.05 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
    }

    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeHalfW * 1.72, pillarH * 0.94, 0.032 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.rotation.x = -0.22;
    frontGlass.position.set(0, (L.bridgeRoofY + L.bridgeCoamingY) * 0.5, (L.bridgeFrontZ + roofFrontZ) * 0.5 - 0.02 * S);
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.03 * S, pillarH * 0.92, bridgeLen * 0.78, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.rotation.z = sgn * 0.11;
        sideGlass.position.set(sgn * ((L.bridgeHalfW + roofHalfW) * 0.5 - 0.04 * S), (L.bridgeRoofY + L.bridgeCoamingY) * 0.5, bridgeCenterZ + 0.02 * S);
        chassisPivot.add(sideGlass);
    }

    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeHalfW * 1.48, 0.28 * S, 0.30 * S, 0.025 * S, 2, 2.5)), matTrim);
    helmConsole.position.set(0, L.bridgeCoamingY + 0.11 * S, L.bridgeFrontZ - 0.28 * S);
    const radarMonitor = makeMesh('bridge_radar_monitor', makeRoundedBox(0.42 * S, 0.20 * S, 0.05 * S, 0.01 * S, 1, 2.6), matDarkMetal);
    radarMonitor.rotation.x = -0.35;
    radarMonitor.position.set(-0.18 * S, L.bridgeCoamingY + 0.28 * S, L.bridgeFrontZ - 0.26 * S);
    chassisPivot.add(helmConsole, radarMonitor);
    mountSurfaceDecal('bridge_radar_screen', radarMonitor, matRadarScreen, [0.36 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const helmWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 6, 12);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matMetal);
    helmWheel.rotation.x = 0.42;
    helmWheel.position.set(0.22 * S, L.bridgeCoamingY + 0.28 * S, L.bridgeFrontZ - 0.40 * S);
    helmWheelGeo.dispose();
    const captainSeat = makeMesh('bridge_captain_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.26 * S, 0.03 * S, 2, 2.4)), matTrim);
    captainSeat.position.set(0.22 * S, L.bridgeCoamingY + 0.18 * S, bridgeCenterZ - 0.16 * S);
    chassisPivot.add(helmWheel, captainSeat);

    const bridgeRoof = markNamedPart(makeMesh(
        'bridge_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(roofHalfW * 2.08, 0.11 * S, (roofFrontZ - roofRearZ) + 0.26 * S, 0.028 * S, 2, 2.4)),
        matSuper
    ));
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.04 * S, (roofFrontZ + roofRearZ) * 0.5 + 0.04 * S);
    chassisPivot.add(bridgeRoof);

    const searchHousing = makeMesh('bridge_searchlight_housing', makeRoundedBox(0.22 * S, 0.16 * S, 0.20 * S, 0.03 * S, 2, 2.4), matDarkMetal);
    searchHousing.position.set(0, L.bridgeRoofY + 0.15 * S, roofFrontZ + 0.04 * S);
    const searchLens = makeMesh('bridge_searchlight_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
    searchLens.position.set(0, L.bridgeRoofY + 0.15 * S, roofFrontZ + 0.145 * S);
    chassisPivot.add(searchHousing, searchLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navBox = makeMesh(`nav_light_box_${tag}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.14 * S, 0.016 * S, 1, 2.5), matTrim);
        navBox.position.set(sgn * (roofHalfW + 0.02 * S), L.bridgeRoofY + 0.06 * S, roofFrontZ - 0.06 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.055 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (roofHalfW + 0.055 * S), L.bridgeRoofY + 0.06 * S, roofFrontZ - 0.02 * S);
        chassisPivot.add(navBox, navLens);
    }

    const mastBaseZ = bridgeCenterZ - 0.18 * S;
    const mastTopY = L.bridgeRoofY + 0.72 * S;
    makeStrutBetween('mast_strut_fl', [0.16 * S, L.bridgeRoofY + 0.06 * S, mastBaseZ + 0.12 * S], [0.06 * S, mastTopY, mastBaseZ], L.rMast, matMetal, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('mast_strut_fr', [-0.16 * S, L.bridgeRoofY + 0.06 * S, mastBaseZ + 0.12 * S], [-0.06 * S, mastTopY, mastBaseZ], L.rMast, matMetal, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('mast_strut_r', [0, L.bridgeRoofY + 0.06 * S, mastBaseZ - 0.22 * S], [0, mastTopY, mastBaseZ - 0.04 * S], L.rMast, matMetal, { embed: 0.025 * S, parent: chassisPivot });

    const mastCap = makeMesh('mast_radar_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matDarkMetal);
    mastCap.position.set(0, mastTopY, mastBaseZ);
    chassisPivot.add(mastCap);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.05 * S, mastBaseZ], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_spinner_hub', makeRoundedBox(0.12 * S, 0.09 * S, 0.12 * S, 0.022 * S, 2, 2.4), matDarkMetal);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.075 * S, 0.11 * S, 0.022 * S, 2, 2.4)), matSuper);
    radarBar.position.set(0, 0.055 * S, 0);
    radarPivot.add(radarHub, radarBar);

    const satcomDomeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.14 * S, 0.07 * S], [0.11 * S, 0.14 * S], [0.05 * S, 0.18 * S], [0, 0.19 * S]], 12);
    const satcomDome = makeMesh('bridge_satcom_dome_l', satcomDomeGeo, matSuper);
    satcomDome.position.set(0.32 * S, L.bridgeRoofY + 0.08 * S, mastBaseZ - 0.08 * S);
    satcomDomeGeo.dispose();
    chassisPivot.add(satcomDome);
    makeStrutBetween('whip_antenna_r', [-0.36 * S, L.bridgeRoofY + 0.06 * S, mastBaseZ - 0.10 * S], [-0.42 * S, mastTopY + 0.42 * S, mastBaseZ - 0.24 * S], [0.016 * S, 0.006 * S], matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.02 * S, turretZ: L.turretZ,
        frontDeckY: L.deckY + 0.14 * S, pivotName: 'turret_pivot',
        maxDepressDeg: 10, barrelOffsetZ: 0.14 * S, recoilStroke: 0.12 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matSuper });

    const recW = Math.min(0.30 * S, turret.cradleInnerHalfW * 1.82);
    const gunHousing = markNamedPart(makeMesh('turret_gun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.22 * S, 0.42 * S, 0.03 * S, 2, 2.4)), matSuper));
    gunHousing.position.set(0, 0.02 * S, -0.02 * S);
    const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.10 * S, 0.10 * S, 0.16 * S, 0.018 * S, 1, 2.5), matDarkMetal);
    opticPod.position.set(0.06 * S, 0.16 * S, 0.02 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.055 * S, 0.055 * S, 0.02 * S, 0.008 * S, 1, 2.6), matGlow, false);
    opticLens.position.set(0.06 * S, 0.16 * S, 0.105 * S);
    const ammoDrumGeo = makeLatheProfile([[0, -0.07 * S], [0.085 * S, -0.07 * S], [0.085 * S, 0.07 * S], [0, 0.07 * S]], 10);
    ammoDrumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum_l', ammoDrumGeo, matDarkMetal);
    ammoDrum.position.set(recW * 0.5 + 0.055 * S, 0.02 * S, -0.04 * S);
    ammoDrumGeo.dispose();
    turret.barrelPitch.add(gunHousing, opticPod, opticLens, ammoDrum);

    const barrelLen = 0.72 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.18 * S], [L.rBarrel, 0.20 * S],
        [L.rBarrel * 0.88, barrelLen - 0.10 * S], [0.048 * S, barrelLen - 0.08 * S],
        [0.048 * S, barrelLen], [0, barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('turret_autocannon_barrel', barrelGeo, matDarkMetal));
    barrelMesh.position.set(0, 0.03 * S, 0.14 * S);
    barrelGeo.dispose();
    turret.recoilPivot.add(barrelMesh);

    const hatchZ = hasMissilePod ? -L.halfL + 0.34 * S : L.aftPodZ;
    const hatchBase = makeMesh('aft_deck_hatch_frame', makeRecessedPanel(0.56 * S, 0.08 * S, 0.52 * S, 0.05 * S, 0.05 * S, 0.01 * S, { upAxis: '+y' }), matDarkMetal);
    hatchBase.position.set(0, L.deckY + 0.055 * S, hatchZ);
    chassisPivot.add(hatchBase);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.deckY + 0.09 * S, hatchZ - 0.24 * S], {
        role: 'hatch_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchLid = makeMesh('aft_deck_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.045 * S, 0.44 * S, 0.012 * S, 2, 2.5)), matSuper);
    hatchLid.position.set(0, 0.022 * S, 0.24 * S);
    const hatchHandle = makeMesh('aft_deck_hatch_handle', makeRoundedBox(0.14 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.6), matMetal);
    hatchHandle.position.set(0, 0.052 * S, 0.38 * S);
    hatchOffset.add(hatchLid, hatchHandle);

    if (!hasMissilePod) {
        const aftPad = makeMesh('aft_drone_pad', makeRoundedBox(0.76 * S, 0.03 * S, 0.76 * S, 0.01 * S, 1, 2.6), matDeck);
        aftPad.position.set(0, L.deckY + 0.052 * S, L.aftPodZ + 0.36 * S);
        chassisPivot.add(aftPad);
        mountSurfaceDecal('aft_deck_emblem_decal', aftPad, matDeckEmblem, [0.66 * S, 0.66 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    } else {
        const podBase = makeMesh('missile_pod_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.16 * S, 0.68 * S, 0.025 * S, 2, 2.4)), matDarkMetal);
        podBase.position.set(0, L.deckY + 0.10 * S, L.aftPodZ + 0.22 * S);
        chassisPivot.add(podBase);

        const podPivot = markNamedPart(mountPivotAtLocal('missile_pod_pivot', chassisPivot, [0, L.deckY + 0.20 * S, L.aftPodZ - 0.02 * S], {
            role: 'launcher_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
        }));
        const podOffset = makeOffsetGroup(podPivot, 'missile_pod_offset', { rot: [-0.22 - openAmount * 0.56, 0, 0] });
        const podBox = markNamedPart(makeMesh('missile_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.66 * S, 0.035 * S, 2, 2.4)), matSuper));
        podBox.position.set(0, 0.18 * S, 0.24 * S);
        podOffset.add(podBox);

        const noseCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.04 * S], [0.025 * S, 0.09 * S], [0, 0.10 * S]], 10);
        noseCapGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-0.18 * S, 0.18 * S]) {
            for (const sy of [0.11 * S, 0.25 * S]) {
                const cap = makeMesh(`missile_warhead_${sx > 0 ? 'l' : 'r'}_${sy > 0.18 * S ? 't' : 'b'}`, noseCapGeo, matBuoy);
                cap.position.set(sx, sy, 0.56 * S);
                podOffset.add(cap);
            }
        }
        noseCapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            buildTelescopingPiston(
                `missile_piston_${tag}`,
                chassisPivot, [sgn * 0.32 * S, L.deckY + 0.16 * S, L.aftPodZ + 0.44 * S],
                podOffset, [sgn * 0.32 * S, 0.06 * S, 0.44 * S],
                [0.026 * S, 0.016 * S],
                { cylinder: matDarkMetal, rod: matMetal },
                { maxStrokeRatio: 2.2 }
            );
        }
    }

    const shroudGeo = makeLatheProfile([
        [L.rProp * 1.18, -0.10 * S], [L.rProp * 1.32, -0.09 * S], [L.rProp * 1.32, 0.10 * S],
        [L.rProp * 1.18, 0.10 * S], [L.rProp * 1.14, 0], [L.rProp * 1.18, -0.10 * S]
    ], 14);
    shroudGeo.rotateX(Math.PI * 0.5);
    const propHubGeo = makeLatheProfile([[0, -0.06 * S], [0.042 * S, -0.05 * S], [0.042 * S, 0.05 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.38 * S;
        const py = L.waterlineY * 0.56;
        const pz = -L.halfL + 0.16 * S;

        makeStrutBetween(`prop_shaft_${tag}`, [px, py + 0.12 * S, pz + 0.42 * S], [px, py, pz], 0.028 * S, matDarkMetal, { embed: 0.025 * S, parent: chassisPivot });
        const shroud = makeMesh(`prop_shroud_${tag}`, shroudGeo, matDarkMetal);
        shroud.position.set(px, py, pz);
        chassisPivot.add(shroud);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, py, pz], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const blade = makeMesh(`prop_blade_${tag}_${b + 1}`, makeRoundedBox(0.055 * S, L.rProp * 0.96, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.52, Math.sin(ang) * L.rProp * 0.52, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.42;
            propPivot.add(blade);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, py + 0.04 * S, -L.halfL - 0.04 * S], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderBlade = makeMesh(`rudder_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.26 * S, 0.16 * S, 0.008 * S, 1, 2.6)), matHull);
        rudderBlade.position.set(0, -0.04 * S, -0.06 * S);
        rudderPivot.add(rudderBlade);

        const jetGlow = makeMesh(`stern_thruster_glow_${tag}`, makeRoundedBox(0.11 * S, 0.09 * S, 0.04 * S, 0.014 * S, 1, 2.6), matGlow, false);
        jetGlow.position.set(px, L.waterlineY + 0.24 * S, -L.halfL - 0.01 * S);
        chassisPivot.add(jetGlow);
    }
    shroudGeo.dispose();
    propHubGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0.22 * S, L.bridgeCoamingY + 0.22 * S, bridgeCenterZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.03 * S, 0.14 * S + barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [0.38 * S, L.waterlineY * 0.56, -L.halfL - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.38 * S, L.waterlineY * 0.56, -L.halfL - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(upperHullMesh, { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot,
        center: [0, (L.bridgeRoofY + L.deckY) * 0.5, bridgeCenterZ],
        halfExtents: [L.bridgeHalfW, (L.bridgeRoofY - L.deckY) * 0.5, bridgeLen * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_ship_turret', type: 'box', parentNode: turret.turretYaw,
        center: [0, 0.22 * S, 0.18 * S], halfExtents: [0.24 * S, 0.22 * S, 0.42 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.turretZ - (-L.halfL + 0.16 * S)).toFixed(4))
        }
    });
}