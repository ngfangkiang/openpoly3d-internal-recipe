// Asset: amphibious_transport_hovercraft | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Fan Amphibious LCAC
// Features: Inflatable finger skirt, articulated bow ramp + telescoping pistons, asymmetric pilothouse, twin ducted fans & rudders

export const meta = {
    id: 'amphibious_transport_hovercraft',
    name: 'Amphibious Transport Hovercraft',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_ramp', 'amphibious_transport', 'cargo_carrier'],
    sceneTags: ['hovercraft', 'amphibious', 'military', 'transport', 'lcac', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_grey', options: ['naval_grey', 'coast_guard', 'arctic_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasCargoLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Assault LCAC', values: { colorway: 'naval_grey', accentColor: '', hullLength: 5.4, hasCargoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coast Recon', values: { colorway: 'coast_guard', accentColor: '', hullLength: 4.8, hasCargoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Landing Open', values: { colorway: 'naval_grey', accentColor: '', hullLength: 6.2, hasCargoLoad: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_expedition', accentColor: '#00E5FF', hullLength: 5.6, hasCargoLoad: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Unloaded Open', values: { colorway: 'coast_guard', accentColor: '#FF9E2C', hullLength: 5.2, hasCargoLoad: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_supply_crate_pallet', 'naval_dock_bollard_pier', 'coastal_radar_watchtower', 'amphibious_recon_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_grey', 'coast_guard', 'arctic_expedition'], 'naval_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasCargoLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_grey: {
            hull: '#5A6572', hullDark: '#3A424D', deck: '#474F59', stripe: '#D4A24C',
            crate: '#4D5D48', buoy: '#E05A2B', light: '#FF9E2C', code: 'LCAC-07'
        },
        coast_guard: {
            hull: '#EEF4FA', hullDark: '#263242', deck: '#454D57', stripe: '#E04B2D',
            crate: '#D98A2B', buoy: '#FF5E2B', light: '#FF9E2C', code: 'SAR-04'
        },
        arctic_expedition: {
            hull: '#DCE6EE', hullDark: '#2E3A48', deck: '#4A5562', stripe: '#2F6FD6',
            crate: '#C94B3B', buoy: '#FF6B2B', light: '#00E5FF', code: 'ARC-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_grey;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        hullW: 3.16 * S,
        skirtH: 0.56 * S,
        hullBaseY: 0.54 * S,
        deckY: 0.90 * S,
        sponsonTopY: 1.32 * S,
        sponsonW: 0.66 * S,
        sponsonX: 1.21 * S,
        wellW: 1.72 * S,
        bowRampZ: hullLength * 0.44 * S,
        rampW: 1.64 * S,
        rampH: 1.04 * S,
        cabinZ: 0.58 * S,
        cabinL: 1.56 * S,
        cabinW: 0.86 * S,
        cabinRoofY: 2.18 * S,
        fanZ: -hullLength * 0.34 * S,
        fanX: 0.82 * S,
        fanY: 1.72 * S,
        rFanDuct: 0.62 * S,
        ductDepth: 0.48 * S,
        rudderZ: -hullLength * 0.34 * S - 0.32 * S,
        hasCargoLoad
    });

    const matHull = makeMat('mat_hover_hull', 'primary_surface', {
        color: pal.hull, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.38, metalness: 0.24,
        hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHullDark = makeMat('mat_hover_trim', 'secondary_trim', {
        color: pal.hullDark, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_hover_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.78, metalness: 0.14, microKind: 'knurled_grip'
    });
    const matSkirt = makeMat('mat_hover_skirt', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoMode: 'cool'
    });
    const matStripe = makeMat('mat_hover_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.10
    });
    const matMetal = makeMat('mat_hover_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_hover_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_hover_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCrate = makeMat('mat_hover_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines'
    });
    const matBuoy = makeMat('mat_hover_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_hover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_hover_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_hover_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.75, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_hover_nav_port', 'emissive_core', {
        color: '#FF3B4A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4A', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF3B4A', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_hover_nav_stbd', 'emissive_core', {
        color: '#2CE67A', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE67A', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#2CE67A', dayEmissiveIntensity: 0.30,
        nightEmissive: '#2CE67A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_hover_hull_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.16, w - 28, h * 0.14);
        ctx.fillRect(14, h * 0.74, w - 28, h * 0.08);
        ctx.fillStyle = colorway === 'naval_grey' ? '#EEF5FB' : '#1E2530';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05 });

    const decalDeckMat = makeCanvasDecal('decal_hover_deck_zone', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B43C';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#E5B43C';
        for (let i = 0; i < 6; i++) {
            const x0 = 42 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 28);
            ctx.lineTo(x0 + 36, 28);
            ctx.lineTo(x0 + 18, 66);
            ctx.lineTo(x0 - 18, 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARGO DECK · 24T', w * 0.5, h * 0.54, w - 80);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.05 });

    const decalMfdMat = makeCanvasDecal('decal_hover_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.5, h * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.5, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LIFT 98%', w * 0.64, h * 0.34, w * 0.32);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('RPM 2400', w * 0.64, h * 0.62, w * 0.32);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_grey;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hover_hull) matByName.mat_hover_hull.color.set(p.hull);
        if (matByName.mat_hover_trim) matByName.mat_hover_trim.color.set(p.hullDark);
        if (matByName.mat_hover_deck) matByName.mat_hover_deck.color.set(p.deck);
        if (matByName.mat_hover_stripe) matByName.mat_hover_stripe.color.set(p.stripe);
        if (matByName.mat_hover_crate) matByName.mat_hover_crate.color.set(p.crate);
        if (matByName.mat_hover_buoy) matByName.mat_hover_buoy.color.set(p.buoy);
        if (matByName.mat_hover_light) {
            matByName.mat_hover_light.color.set(lx);
            setDayEmissive(matByName.mat_hover_light, lx, 0.32);
            setNightEmissive(matByName.mat_hover_light, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Inflatable Air-Cushion Skirt + Segmented Rubber Fingers
    const halfW = L.hullW * 0.5;
    const halfL = L.hullL * 0.5;
    const bowChamfer = 0.58 * S;
    const sternChamfer = 0.34 * S;
    const skirtPts = [
        [-halfW + bowChamfer, halfL],
        [halfW - bowChamfer, halfL],
        [halfW, halfL - bowChamfer],
        [halfW, -halfL + sternChamfer],
        [halfW - sternChamfer, -halfL],
        [-halfW + sternChamfer, -halfL],
        [-halfW, -halfL + sternChamfer],
        [-halfW, halfL - bowChamfer]
    ];
    const skirtGeo = makeBeveledExtrude(skirtPts, L.skirtH, 0.08 * S, {
        axis: 'y', cornerRadius: 0.16 * S, cornerSegments: 3, bevelSegments: 2
    });
    const skirtMesh = markNamedPart(makeMesh('cushion_skirt_base', skirtGeo, matSkirt));
    skirtMesh.position.y = L.skirtH * 0.5;
    chassisPivot.add(skirtMesh);
    skirtGeo.dispose();

    const fingerGeo = makeRoundedBox(0.18 * S, L.skirtH * 0.84, 0.28 * S, 0.055 * S, 2, 2.3);
    const sideFingerCount = Math.max(7, Math.round(hullLength * 1.45));
    const fingerSpanZ = L.hullL - bowChamfer * 1.8 - sternChamfer * 1.5;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'port' : 'stbd';
        for (let i = 0; i < sideFingerCount; i++) {
            const t = i / (sideFingerCount - 1);
            const zPos = (-halfL + sternChamfer * 0.9) + t * fingerSpanZ;
            const fMesh = makeMesh(`skirt_finger_${sideTag}_${i}`, fingerGeo, matSkirt);
            fMesh.position.set(sgn * (halfW - 0.02 * S), L.skirtH * 0.45, zPos);
            chassisPivot.add(fMesh);
        }
    }
    const bowFingerGeo = makeRoundedBox(0.28 * S, L.skirtH * 0.82, 0.18 * S, 0.055 * S, 2, 2.3);
    for (let i = -3; i <= 3; i++) {
        const bf = makeMesh(`skirt_finger_bow_${i + 3}`, bowFingerGeo, matSkirt);
        bf.position.set(i * 0.27 * S, L.skirtH * 0.44, halfL - 0.02 * S);
        chassisPivot.add(bf);
    }
    fingerGeo.dispose();
    bowFingerGeo.dispose();

    // Perimeter Rub-Strake Collar (steps cleanly above skirt, zero Z-fighting)
    const strakePts = skirtPts.map(([px, pz]) => [px * 1.015, pz * 1.012]);
    const strakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strakePts, 0.11 * S, 0.024 * S, {
        axis: 'y', cornerRadius: 0.14 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const strakeMesh = makeMesh('hull_rub_strake', strakeGeo, matHullDark);
    strakeMesh.position.y = L.hullBaseY + 0.055 * S;
    chassisPivot.add(strakeMesh);
    strakeGeo.dispose();

    // 2. Main Buoyancy Hull & Cargo Well Deck
    const hullPts = skirtPts.map(([px, pz]) => [px * 0.96, pz * 0.96]);
    const hullThick = L.deckY - (L.hullBaseY + 0.06 * S);
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, hullThick, 0.03 * S, {
        axis: 'y', cornerRadius: 0.12 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('main_buoyancy_hull', hullGeo, matHull));
    hullMesh.position.y = L.hullBaseY + 0.06 * S + hullThick * 0.5;
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const deckPlateL = L.hullL * 0.72;
    const deckPlateGeo = makeRoundedBox(L.wellW, 0.04 * S, deckPlateL, 0.012 * S, 1, 2.6);
    const deckPlate = markNamedPart(makeMesh('cargo_well_deck', deckPlateGeo, matDeck));
    deckPlate.position.set(0, L.deckY + 0.012 * S, 0.28 * S);
    chassisPivot.add(deckPlate);
    deckPlateGeo.dispose();

    mountSurfaceDecal('decal_cargo_deck', deckPlate, decalDeckMat, [L.wellW * 0.84, L.wellW * 0.84], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, -0.22 * S], parent: chassisPivot
    });

    // Subtle cargo deck edge guide strips
    const guideGeo = makeRoundedBox(0.045 * S, 0.022 * S, deckPlateL * 0.88, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`deck_guide_strip_${sgn > 0 ? 'port' : 'stbd'}`, guideGeo, matLight, false);
        strip.position.set(sgn * (L.wellW * 0.5 - 0.05 * S), L.deckY + 0.036 * S, 0.28 * S);
        chassisPivot.add(strip);
    }
    guideGeo.dispose();

    // 3. Port & Starboard Armored Side Sponsons + Intake Louvers + Livery Decals
    const sponsonL = L.hullL * 0.74;
    const sponsonH = L.sponsonTopY - L.deckY;
    const sponsonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW, sponsonH, sponsonL, 0.045 * S, 2, 2.4));
    const sponsons = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const sp = markNamedPart(makeMesh(`sponson_${tag}`, sponsonGeo, matHull));
        sp.position.set(sgn * L.sponsonX, L.deckY + sponsonH * 0.5 - 0.02 * S, -0.02 * S);
        chassisPivot.add(sp);
        sponsons[tag] = sp;

        // Forward angled glacis nose cap on each sponson
        const glacis = makeMesh(`sponson_glacis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW * 0.92, sponsonH * 0.72, 0.42 * S, 0.04 * S, 2, 2.4)), matHullDark);
        glacis.position.set(sgn * L.sponsonX, L.deckY + sponsonH * 0.34, sponsonL * 0.5 + 0.14 * S);
        glacis.rotation.x = 0.42;
        chassisPivot.add(glacis);

        // Outboard recessed turbine intake louvers (using upAxis '+x'/'-x' directly)
        const louverGeo = makeRecessedPanel(0.06 * S, sponsonH * 0.52, 0.88 * S, 0.028 * S, 0.036 * S, 0.008 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const louver = makeMesh(`sponson_intake_${tag}`, louverGeo, matHullDark);
        louver.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 - 0.01 * S), L.deckY + sponsonH * 0.5, -0.78 * S);
        chassisPivot.add(louver);
        louverGeo.dispose();

        // Hull tactical ID decal on forward outboard sponson wall
        mountSurfaceDecal(`decal_hull_id_${tag}`, sp, decalSideMat, [0.96 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006, offsetUV: [sgn * 0.72 * S, 0.02 * S],
            conformToSurface: 'auto', parent: chassisPivot
        });

        // Bow twin floodlight housing + lens
        const flHousing = makeMesh(`bow_flood_housing_${tag}`, makeRoundedBox(0.24 * S, 0.14 * S, 0.14 * S, 0.024 * S, 2, 2.5), matHullDark);
        flHousing.position.set(sgn * L.sponsonX, L.sponsonTopY + 0.05 * S, sponsonL * 0.5 - 0.14 * S);
        const flLens = makeMesh(`bow_flood_lens_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        flLens.position.set(sgn * L.sponsonX, L.sponsonTopY + 0.05 * S, sponsonL * 0.5 - 0.065 * S);
        chassisPivot.add(flHousing, flLens);

        // Mooring bollards (fore & aft)
        const bollardGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.03 * S], [0.036 * S, 0.14 * S], [0.052 * S, 0.16 * S], [0, 0.16 * S]], 10);
        for (const bz of [sponsonL * 0.44, -sponsonL * 0.44]) {
            const bMesh = makeMesh(`bollard_${tag}_${bz > 0 ? 'fore' : 'aft'}`, bollardGeo, matIron);
            bMesh.position.set(sgn * (L.sponsonX + 0.18 * S), L.sponsonTopY - 0.02 * S, bz);
            chassisPivot.add(bMesh);
        }
        bollardGeo.dispose();

        // Maritime navigation lights (Port = Red +X, Starboard = Green -X)
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 + 0.02 * S), L.sponsonTopY - 0.08 * S, sponsonL * 0.36);
        chassisPivot.add(navLight);
    }
    sponsonGeo.dispose();

    // 4. Articulated Front Bow Loading Ramp + Twin Telescoping Hydraulic Pistons
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, L.deckY + 0.01 * S, L.bowRampZ], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount
    }));
    const rampHost = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [openAmount * (72 * Math.PI / 180), 0, 0] });

    const rampCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.11 * S, 0.024 * S, 2, 2.5));
    const rampCore = markNamedPart(makeMesh('bow_loading_ramp', rampCoreGeo, matHullDark));
    rampCore.position.set(0, L.rampH * 0.5, 0);
    rampHost.add(rampCore);
    rampCoreGeo.dispose();

    const rampTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.96, 0.16 * S, 0.075 * S, 0.016 * S, 2, 2.5));
    const rampTip = makeMesh('bow_ramp_lip', rampTipGeo, matStripe);
    rampTip.position.set(0, L.rampH + 0.04 * S, 0.012 * S);
    rampTip.rotation.x = 0.24;
    rampHost.add(rampTip);
    rampTipGeo.dispose();

    const cleatGeo = makeRoundedBox(L.rampW * 0.86, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const cleat = makeMesh(`ramp_cleat_${i}`, cleatGeo, matMetal);
        cleat.position.set(0, 0.16 * S + i * 0.18 * S, -0.056 * S);
        rampHost.add(cleat);
    }
    cleatGeo.dispose();

    // Heavy hinge knuckles anchoring ramp to deck
    const hingeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [0, 0.14 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const hx of [-0.62 * S, 0, 0.62 * S]) {
        const knuckle = makeMesh(`ramp_hinge_${hx < 0 ? 'r' : hx > 0 ? 'l' : 'c'}`, hingeGeo, matIron);
        knuckle.position.set(hx + 0.07 * S, L.deckY + 0.01 * S, L.bowRampZ);
        chassisPivot.add(knuckle);
    }
    hingeGeo.dispose();

    // Twin hydraulic telescoping actuators bridging forward sponsons to rampHost
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot,
            [sgn * (L.rampW * 0.5 + 0.08 * S), L.sponsonTopY - 0.10 * S, L.bowRampZ - 0.68 * S],
            rampHost,
            [sgn * (L.rampW * 0.5 + 0.04 * S), L.rampH * 0.58, -0.04 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matHullDark, rod: matMetal },
            { maxStrokeRatio: 2.3 }
        );
    }

    // 5. Starboard (-X) Asymmetric Armored Pilothouse / Command Wheelhouse
    const cabX = -L.sponsonX + 0.04 * S;
    const cabBaseY = L.sponsonTopY - 0.04 * S;
    const cabLowerH = 0.42 * S;
    const cabGlassH = 0.44 * S;
    const cabLower = markNamedPart(makeMesh(
        'pilothouse_lower_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, cabLowerH, L.cabinL, 0.04 * S, 2, 2.4)),
        matHull
    ));
    cabLower.position.set(cabX, cabBaseY + cabLowerH * 0.5, L.cabinZ);
    chassisPivot.add(cabLower);

    // Interior helm console + glowing 512px MFD + captain seat (visible through glazed wheelhouse)
    const helmConsole = makeMesh('pilothouse_console', makeRoundedBox(L.cabinW * 0.72, 0.24 * S, 0.34 * S, 0.025 * S, 2, 2.5), matHullDark);
    helmConsole.position.set(cabX, cabBaseY + cabLowerH + 0.06 * S, L.cabinZ + L.cabinL * 0.24);
    helmConsole.userData.aoOccluder = false;
    chassisPivot.add(helmConsole);

    mountSurfaceDecal('decal_pilothouse_mfd', helmConsole, decalMfdMat, [L.cabinW * 0.54, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S], parent: chassisPivot
    });

    const helmSeat = makeMesh('pilothouse_seat', makeRoundedBox(0.38 * S, 0.36 * S, 0.36 * S, 0.04 * S, 2, 2.4), matIron);
    helmSeat.position.set(cabX, cabBaseY + cabLowerH + 0.04 * S, L.cabinZ - 0.18 * S);
    helmSeat.userData.aoOccluder = false;
    chassisPivot.add(helmSeat);

    // 4 Corner Window Pillars + Glazed Windscreen/Side Windows
    const pillarY0 = cabBaseY + cabLowerH - 0.02 * S;
    const pillarY1 = L.cabinRoofY - 0.06 * S;
    const cHalfW = L.cabinW * 0.44;
    const cHalfL = L.cabinL * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `cabin_pillar_${sx > 0 ? 'in' : 'out'}_${sz > 0 ? 'f' : 'r'}`,
                [cabX + sx * cHalfW, pillarY0, L.cabinZ + sz * cHalfL],
                [cabX + sx * (cHalfW * 0.90), pillarY1, L.cabinZ + sz * (sz > 0 ? cHalfL * 0.78 : cHalfL * 0.96)],
                0.036 * S, matHullDark, { parent: chassisPivot }
            );
        }
    }

    const frontGlass = makeMesh('pilothouse_windshield', makeRoundedBox(L.cabinW * 0.80, cabGlassH * 1.02, 0.028 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(cabX, pillarY0 + cabGlassH * 0.52, L.cabinZ + cHalfL * 0.89);
    frontGlass.rotation.x = -0.22;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    const sideGlassGeo = makeRoundedBox(0.026 * S, cabGlassH * 0.96, L.cabinL * 0.76, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const sg = makeMesh(`pilothouse_window_${sx > 0 ? 'in' : 'out'}`, sideGlassGeo, matGlass, false);
        sg.position.set(cabX + sx * (cHalfW * 0.94), pillarY0 + cabGlassH * 0.5, L.cabinZ - 0.02 * S);
        sg.userData.aoOccluder = false;
        chassisPivot.add(sg);
    }
    sideGlassGeo.dispose();

    const rearBulkhead = makeMesh('pilothouse_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.88, cabGlassH + 0.06 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matHull);
    rearBulkhead.position.set(cabX, pillarY0 + cabGlassH * 0.5, L.cabinZ - cHalfL);
    chassisPivot.add(rearBulkhead);

    // Pilothouse Armored Roof + Sun Visor Brow + Strobe Beacon + Rotating Radar
    const cabRoof = markNamedPart(makeMesh(
        'pilothouse_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.96, 0.11 * S, L.cabinL * 0.96, 0.03 * S, 2, 2.4)),
        matHullDark
    ));
    cabRoof.position.set(cabX, L.cabinRoofY, L.cabinZ - 0.04 * S);
    chassisPivot.add(cabRoof);

    const roofBrow = makeMesh('pilothouse_brow', makeRoundedBox(L.cabinW * 0.92, 0.055 * S, 0.20 * S, 0.015 * S, 1, 2.5), matStripe);
    roofBrow.position.set(cabX, L.cabinRoofY + 0.01 * S, L.cabinZ + L.cabinL * 0.48);
    roofBrow.rotation.x = 0.18;
    chassisPivot.add(roofBrow);

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.02 * S, 1, 2.4), matIron);
    beaconBase.position.set(cabX - 0.22 * S, L.cabinRoofY + 0.075 * S, L.cabinZ + 0.26 * S);
    const beaconDome = makeMesh('roof_beacon_dome', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.065 * S], [0.038 * S, 0.10 * S], [0, 0.11 * S]], 12), matLight, false);
    beaconDome.position.set(cabX - 0.22 * S, L.cabinRoofY + 0.10 * S, L.cabinZ + 0.26 * S);
    chassisPivot.add(beaconBase, beaconDome);

    const radarPedestal = makeMesh('radar_mast_pedestal', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.075 * S, 0.22 * S], [0, 0.22 * S]], 10), matIron);
    radarPedestal.position.set(cabX + 0.06 * S, L.cabinRoofY + 0.04 * S, L.cabinZ - 0.22 * S);
    chassisPivot.add(radarPedestal);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [cabX + 0.06 * S, L.cabinRoofY + 0.26 * S, L.cabinZ - 0.22 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.075 * S, 0.12 * S, 0.022 * S, 2, 2.4)), matHull);
    radarBar.position.set(0, 0.03 * S, 0);
    const radarHub = makeMesh('radar_scanner_hub', makeRoundedBox(0.16 * S, 0.095 * S, 0.16 * S, 0.025 * S, 2, 2.4), matStripe);
    radarHub.position.set(0, 0.02 * S, 0);
    radarPivot.add(radarBar, radarHub);

    // Twin comms whip antennas on aft pilothouse roof
    for (const ax of [-0.28 * S, 0.28 * S]) {
        const whip = makeMesh(`comms_antenna_${ax < 0 ? 'out' : 'in'}`, makeTaperedTube([[0, 0, 0], [0, 0.42 * S, -0.04 * S], [0, 0.82 * S, -0.10 * S]], [0.016 * S, 0.010 * S, 0.005 * S], 6, 6), matIron);
        whip.position.set(cabX + ax, L.cabinRoofY + 0.04 * S, L.cabinZ - 0.56 * S);
        chassisPivot.add(whip);
    }

    // 6. Port (+X) Asymmetric Machinery Pod: Twin Fuel Tanks, Exhaust Stack & Life Buoy
    const portX = L.sponsonX - 0.02 * S;
    const tankGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.17 * S, 0.10 * S], [0.17 * S, 0.84 * S], [0.16 * S, 0.92 * S], [0, 0.94 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const [idx, tx] of [[-0.14 * S], [0.14 * S]].map((v, i) => [i, v[0]])) {
        const tank = makeMesh(`port_fuel_tank_${idx}`, tankGeo, matHullDark);
        tank.position.set(portX + tx, L.sponsonTopY + 0.16 * S, 0.24 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    const strapGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (const sz of [0.48 * S, 0.92 * S]) {
        const strap = makeMesh(`fuel_tank_strap_${sz > 0.7 * S ? 'f' : 'r'}`, strapGeo, matBrass);
        strap.position.set(portX, L.sponsonTopY + 0.15 * S, sz);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const exhaustStack = makeMesh('port_exhaust_stack', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.58 * S], [0.13 * S, 0.64 * S], [0.08 * S, 0.64 * S], [0, 0.60 * S]], 12), matIron);
    exhaustStack.position.set(portX + 0.04 * S, L.sponsonTopY - 0.02 * S, -0.32 * S);
    chassisPivot.add(exhaustStack);

    // Rescue life-ring buoy mounted on outboard port sponson
    const buoyGeo = new THREE.TorusGeometry(0.18 * S, 0.052 * S, 8, 16);
    buoyGeo.rotateY(Math.PI * 0.5);
    const buoy = makeMesh('port_rescue_buoy', buoyGeo, matBuoy);
    buoy.position.set(L.sponsonX + L.sponsonW * 0.5 + 0.045 * S, L.deckY + sponsonH * 0.56, 0.10 * S);
    chassisPivot.add(buoy);
    buoyGeo.dispose();

    // 7. Optional Cargo Well Payload (Structure Knob: hasCargoLoad)
    if (L.hasCargoLoad) {
        const pallet = makeMesh('cargo_pallet_base', makeRoundedBox(1.36 * S, 0.08 * S, 1.56 * S, 0.014 * S, 1, 2.6), matIron);
        pallet.position.set(0, L.deckY + 0.065 * S, 0.34 * S);
        chassisPivot.add(pallet);

        const crateSpecs = [
            { id: 'crate_main_l', x: 0.30 * S, z: 0.56 * S, w: 0.60 * S, h: 0.48 * S, d: 0.72 * S, rotY: 0.04 },
            { id: 'crate_main_r', x: -0.32 * S, z: 0.52 * S, w: 0.56 * S, h: 0.42 * S, d: 0.68 * S, rotY: -0.05 },
            { id: 'crate_aft_wide', x: 0.02 * S, z: -0.14 * S, w: 1.18 * S, h: 0.52 * S, d: 0.54 * S, rotY: 0.02 }
        ];
        for (const c of crateSpecs) {
            const cMesh = makeMesh(c.id, bakeConvexEdgeHighlight(makeRoundedBox(c.w, c.h, c.d, 0.028 * S, 2, 2.5)), matCrate);
            cMesh.position.set(c.x, L.deckY + 0.10 * S + c.h * 0.5, c.z);
            cMesh.rotation.y = c.rotY;
            chassisPivot.add(cMesh);

            const lid = makeMesh(`${c.id}_lid`, makeRoundedBox(c.w * 1.03, 0.055 * S, c.d * 1.03, 0.014 * S, 1, 2.6), matHullDark);
            lid.position.set(c.x, L.deckY + 0.10 * S + c.h + 0.015 * S, c.z);
            lid.rotation.y = c.rotY;
            chassisPivot.add(lid);
        }
    }

    // 8. Aft Engine Bulkhead + Twin Ducted Propulsion Fans + Articulated Rudder Vanes
    const aftEngineDeck = markNamedPart(makeMesh(
        'aft_engine_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.44 * S, 0.92 * S, 0.045 * S, 2, 2.4)),
        matHullDark
    ));
    aftEngineDeck.position.set(0, L.deckY + 0.20 * S, L.fanZ + 0.08 * S);
    chassisPivot.add(aftEngineDeck);

    // Thick-walled closed toroidal airfoil shroud via makeLatheProfile
    const rOut = L.rFanDuct;
    const rIn = L.rFanDuct - 0.095 * S;
    const hd = L.ductDepth * 0.5;
    const shroudProfile = [
        [rIn, -hd],
        [rIn + 0.03 * S, -hd - 0.02 * S],
        [rOut - 0.02 * S, -hd],
        [rOut + 0.025 * S, 0],
        [rOut - 0.02 * S, hd],
        [rIn + 0.025 * S, hd + 0.025 * S],
        [rIn, hd],
        [rIn - 0.012 * S, 0],
        [rIn, -hd]
    ];
    const shroudGeo = makeLatheProfile(shroudProfile, lodSeg(24, 16));
    shroudGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeLoftSurface(
        [[0, 0.06 * S, 0], [0, L.rFanDuct - 0.13 * S, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.13 * S, twistDeg: 28 },
            { t: 1, profile: 'airfoil', thickness: 0.018 * S, chord: 0.095 * S, twistDeg: 14 }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const rudderGeo = makeLoftSurface(
        [[0, -L.rFanDuct * 0.72, 0], [0, L.rFanDuct * 0.72, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    rudderGeo.translate(0, 0, -0.12 * S);

    const hubGeo = makeLatheProfile([[0, -0.14 * S], [0.11 * S, -0.12 * S], [0.12 * S, 0.08 * S], [0.06 * S, 0.18 * S], [0, 0.20 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.fanX;

        const shroud = markNamedPart(makeMesh(`fan_duct_shroud_${tag}`, shroudGeo, matHull));
        shroud.position.set(fx, L.fanY, L.fanZ);
        chassisPivot.add(shroud);

        // Twin support pylons embedding shroud solidly into aft engine deck
        for (const pxOff of [-0.28 * S, 0.28 * S]) {
            makeStrutBetween(
                `fan_pylon_${tag}_${pxOff > 0 ? 'a' : 'b'}`,
                [fx + pxOff, L.deckY + 0.32 * S, L.fanZ + 0.06 * S],
                [fx + pxOff * 0.92, L.fanY - L.rFanDuct + 0.08 * S, L.fanZ],
                0.055 * S, matHullDark, { parent: chassisPivot }
            );
        }

        // Cross-stator struts anchoring motor nacelle inside shroud
        for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
            makeStrutBetween(
                `fan_stator_${tag}_${Math.round(ang * 10)}`,
                [fx, L.fanY, L.fanZ - 0.10 * S],
                [fx + Math.cos(ang) * (rIn + 0.03 * S), L.fanY + Math.sin(ang) * (rIn + 0.03 * S), L.fanZ - 0.10 * S],
                0.022 * S, matIron, { parent: chassisPivot }
            );
        }

        // Continuous Rotary Fan Pivot (centered strictly at [fx, L.fanY, L.fanZ])
        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${tag}_pivot`, chassisPivot, [fx, L.fanY, L.fanZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const hubMesh = makeMesh(`fan_hub_${tag}`, hubGeo, matStripe);
        fanPivot.add(hubMesh);

        for (let b = 0; b < 4; b++) {
            const bHolder = makeGroup(`fan_blade_${tag}_${b}_holder`);
            bHolder.rotation.z = (b * Math.PI) / 2;
            const bMesh = makeMesh(`fan_blade_${tag}_${b}`, bladeGeo, matMetal);
            bHolder.add(bMesh);
            fanPivot.add(bHolder);
        }

        // Articulated Rudder Vane Pivot behind each fan shroud
        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [fx, L.fanY, L.rudderZ], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rBlade = makeMesh(`rudder_vane_${tag}`, rudderGeo, matStripe);
        rudderPivot.add(rBlade);

        // Top & bottom rudder mounting brackets bridging shroud to rudder shaft
        for (const ryOff of [-L.rFanDuct * 0.76, L.rFanDuct * 0.76]) {
            makeStrutBetween(
                `rudder_bracket_${tag}_${ryOff > 0 ? 't' : 'b'}`,
                [fx, L.fanY + ryOff, L.fanZ - hd + 0.04 * S],
                [fx, L.fanY + ryOff, L.rudderZ],
                0.024 * S, matIron, { parent: chassisPivot }
            );
        }

        // Stern warning light under each fan housing
        const sternLight = makeMesh(`stern_marker_${tag}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5), matNavPort, false);
        sternLight.position.set(fx, L.deckY + 0.24 * S, -halfL + 0.14 * S);
        chassisPivot.add(sternLight);
    }

    shroudGeo.dispose();
    bladeGeo.dispose();
    rudderGeo.dispose();
    hubGeo.dispose();

    // 9. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [cabX, cabBaseY + cabLowerH + 0.14 * S, L.cabinZ - 0.14 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.04 * S, 0.60 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckY + 0.04 * S, -0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('thruster_fx_1', chassisPivot, [L.fanX, L.fanY, L.rudderZ - 0.24 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [-L.fanX, L.fanY, L.rudderZ - 0.24 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addCollider({
        name: 'col_hover_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.sponsonTopY * 0.5, 0],
        halfExtents: [L.hullW * 0.5, L.sponsonTopY * 0.5, L.hullL * 0.5]
    });
    addCollider({
        name: 'col_pilothouse', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [cabX, (cabBaseY + L.cabinRoofY) * 0.5, L.cabinZ],
        halfExtents: [L.cabinW * 0.5, (L.cabinRoofY - cabBaseY) * 0.5 + 0.06 * S, L.cabinL * 0.5]
    });
    addCollider({
        name: 'col_stern_fans', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.fanY, L.fanZ - 0.06 * S],
        halfExtents: [L.fanX + L.rFanDuct, L.rFanDuct, L.ductDepth * 0.65]
    });
    addCollider({
        name: 'col_bow_ramp', type: 'box', parentNode: rampHost, layer: 'vehicle',
        center: [0, L.rampH * 0.5, 0],
        halfExtents: [L.rampW * 0.5, L.rampH * 0.5, 0.08 * S]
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
            envelopeLength: Number(L.hullL.toFixed(4)),
            cabinClearance: Number(L.skirtH.toFixed(4))
        }
    });
}