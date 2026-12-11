// Asset: space_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D orbital starport landing pad with asymmetric service gantry, cryo silos, and night beacons.
// Pure zero-dependency recipe; compile with `npm run import:clip` or `scripts/pack.mjs`.

export const meta = {
    id: 'space_landing_pad',
    name: 'Orbital Space Landing Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'landing_pad', 'night_beacon'],
    sceneTags: ['space', 'landing_pad', 'launchpad', 'scifi', 'starport', 'gantry', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mars_ochre', 'deep_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasUmbilicalArm: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Starport Pad',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.0, hasUmbilicalArm: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Aux Pad',
            values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.9, hasUmbilicalArm: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy Launch Complex',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.15, hasUmbilicalArm: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Telemetry Pad',
            values: { colorway: 'deep_navy', accentColor: '#00E5FF', spireRatio: 1.05, hasUmbilicalArm: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Forward Pad',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', spireRatio: 1.0, hasUmbilicalArm: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_shuttle_lander', 'cryo_fuel_tanker', 'spaceport_radar_tower', 'modular_lunar_habitat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mars_ochre', 'deep_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasUmbilicalArm = options.hasUmbilicalArm !== undefined ? Boolean(options.hasUmbilicalArm) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasUmbilicalArm, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { concrete: '#6A727E', hull: '#E6ECF2', trim: '#39424E', metal: '#B8C4D0', hazard: '#E89B2D', glass: '#7CCBF2', glow: '#00E5FF' },
        mars_ochre: { concrete: '#7D6858', hull: '#D88B52', trim: '#423834', metal: '#C4B39A', hazard: '#F2B84B', glass: '#89D2DC', glow: '#FF9E2C' },
        deep_navy: { concrete: '#4C5666', hull: '#384B6E', trim: '#222A38', metal: '#A8B8CC', hazard: '#D98E32', glass: '#68C2E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        rPlinth: 9.2 * S,
        plinthH: 1.45 * S,
        rDeck: 7.45 * S,
        deckH: 1.15 * S,
        deckTopY: 2.52 * S,
        gantryX: -6.35 * S,
        gantryZ: -4.45 * S,
        gantryBaseW: 4.5 * S,
        gantryBaseH: 4.2 * S,
        gantryLowerH: 8.6 * S * spireRatio,
        gantryUpperH: 6.4 * S * spireRatio,
        spireH: 6.8 * S * spireRatio,
        rSilo: 1.18 * S,
        siloH: 4.4 * S,
        rDish: 1.25 * S,
        rBeacon: 0.34 * S
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_pad_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.68
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_hull) matByName.mat_pad_hull.color.set(p.hull);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_glass) matByName.mat_pad_glass.color.set(p.glass);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.38);
            setNightEmissive(matByName.mat_pad_glow, g, 1.65);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI * 0.25);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.14 * S, {
        axis: 'y', cornerRadius: 0.35 * S, bevelSegments: 2
    }));
    const plinth = markNamedPart(makeMesh('pad_foundation_base', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.12 * S, {
        axis: 'y', cornerRadius: 0.28 * S, bevelSegments: 2
    }));
    const deck = markNamedPart(makeMesh('pad_landing_deck', deckGeo, matTrim));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.08 * S, 0);
    animGroup.add(deck);
    deckGeo.dispose();

    const deckInsetGeo = makeBeveledExtrude(makeOctagonPts(L.rDeck - 0.62 * S), 0.14 * S, 0.04 * S, {
        axis: 'y', cornerRadius: 0.22 * S, bevelSegments: 1
    });
    const deckInset = markNamedPart(makeMesh('pad_deck_surface_plate', deckInsetGeo, matHull));
    deckInset.position.set(0, L.deckTopY + 0.03 * S, 0);
    animGroup.add(deckInset);
    deckInsetGeo.dispose();

    const matDeckDecal = makeCanvasDecal('mat_pad_deck_marking', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B323D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6ECF2';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([28, 18]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 4; i++) {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(i * Math.PI * 0.5);
            ctx2d.fillRect(-10, -w * 0.42, 20, 42);
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 138px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H-01', cx, cy + 6, w * 0.56);
    }, {
        size: 512, clipCircle: true, roughness: 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45
    });
    mountSurfaceDecal('pad_deck_target_decal', deckInset, matDeckDecal, [L.rDeck * 1.44, L.rDeck * 1.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
    });

    const rampGeo = makeRoundedBox(4.4 * S, 0.72 * S, 2.5 * S, 0.10 * S, 1, 2.4, 0.86);
    const frontRamp = markNamedPart(makeMesh('pad_front_access_ramp', rampGeo, matConcrete));
    frontRamp.position.set(0, 0.36 * S, L.rPlinth * 0.94 + 0.65 * S);
    animGroup.add(frontRamp);
    rampGeo.dispose();

    const vestibule = markNamedPart(makeMesh('pad_entry_vestibule', makeRecessedPanel(3.4 * S, 2.1 * S, 0.88 * S, 0.34 * S, 0.48 * S, 0.06 * S), matHull));
    vestibule.position.set(0, L.plinthH * 0.5 + 0.32 * S, L.rDeck * 0.92 + 0.36 * S);
    animGroup.add(vestibule);

    const doorPanelGeo = makeRoundedBox(1.18 * S, 1.38 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (const [tag, sx] of [['l', -0.64], ['r', 0.64]]) {
        const doorLeaf = makeMesh(`pad_blast_door_${tag}`, doorPanelGeo, matTrim);
        doorLeaf.position.set(sx * S, L.plinthH * 0.5 + 0.32 * S, L.rDeck * 0.92 + 0.42 * S);
        animGroup.add(doorLeaf);
    }
    doorPanelGeo.dispose();

    const matSign = makeCanvasDecal('mat_pad_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL PAD-01', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pad_entry_sign_plaque', vestibule, matSign, [2.75 * S, 0.64 * S], {
        face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    const trenchGeo = makeRecessedPanel(3.2 * S, 1.15 * S, 0.95 * S, 0.30 * S, 0.52 * S, 0.05 * S);
    for (const [tag, rx, rz, ry] of [
        ['e', L.rDeck * 0.94, 0, Math.PI * 0.5],
        ['w', -L.rDeck * 0.94, 0, -Math.PI * 0.5]
    ]) {
        const trench = markNamedPart(makeMesh(`pad_flame_trench_${tag}`, trenchGeo, matTrim));
        trench.position.set(rx, L.plinthH + 0.42 * S, rz);
        trench.rotation.y = ry;
        animGroup.add(trench);
    }
    trenchGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, 1.48 * S, 1.65 * S, 0.12 * S, 1, 2.45, 0.72));
    for (let ci = 0; ci < 6; ci++) {
        const ang = (ci * Math.PI) / 3 + Math.PI / 6;
        const cx = Math.cos(ang) * (L.rDeck - 0.52 * S);
        const cz = Math.sin(ang) * (L.rDeck - 0.52 * S);
        const clampMesh = makeMesh(`pad_holddown_clamp_${ci + 1}`, clampGeo, matHazard);
        clampMesh.position.set(cx, L.deckTopY + 0.58 * S, cz);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const guideBaseGeo = makeRoundedBox(0.56 * S, 0.20 * S, 0.56 * S, 0.05 * S, 1, 2.4);
    const guideLensGeo = new THREE.SphereGeometry(0.19 * S, 8, 6);
    for (let gi = 0; gi < 8; gi++) {
        const ang = gi * (Math.PI * 0.25);
        const gx = Math.cos(ang) * (L.rDeck - 0.35 * S);
        const gz = Math.sin(ang) * (L.rDeck - 0.35 * S);
        const gBase = makeMesh(`pad_guide_housing_${gi + 1}`, guideBaseGeo, matTrim);
        gBase.position.set(gx, L.deckTopY + 0.08 * S, gz);
        const gLens = makeMesh(`pad_guide_beacon_${gi + 1}`, guideLensGeo, matGlow, false);
        gLens.position.set(gx, L.deckTopY + 0.20 * S, gz);
        animGroup.add(gBase, gLens);
    }
    guideBaseGeo.dispose();
    guideLensGeo.dispose();

    const gantryBase = markNamedPart(makeMesh(
        'gantry_base_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gantryBaseW, L.gantryBaseH, L.gantryBaseW, 0.16 * S, 2, 2.5, 0.90)),
        matConcrete
    ));
    gantryBase.position.set(L.gantryX, L.gantryBaseH * 0.5, L.gantryZ);
    animGroup.add(gantryBase);

    const lowerBaseY = L.gantryBaseH - 0.12 * S;
    const gantryLower = markNamedPart(makeMesh(
        'gantry_shaft_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(3.2 * S, L.gantryLowerH, 3.2 * S, 0.14 * S, 2, 2.5, 0.86)),
        matHull
    ));
    gantryLower.position.set(L.gantryX, lowerBaseY + L.gantryLowerH * 0.5, L.gantryZ);
    animGroup.add(gantryLower);

    const upperBaseY = lowerBaseY + L.gantryLowerH - 0.10 * S;
    const gantryUpper = markNamedPart(makeMesh(
        'gantry_shaft_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(2.45 * S, L.gantryUpperH, 2.45 * S, 0.12 * S, 2, 2.5, 0.82)),
        matTrim
    ));
    gantryUpper.position.set(L.gantryX, upperBaseY + L.gantryUpperH * 0.5, L.gantryZ);
    animGroup.add(gantryUpper);

    const catwalkGeo = makeRoundedBox(1, 0.36 * S, 1, 0.06 * S, 1, 2.4);
    for (const [idx, yFrac, cw] of [
        [1, 0.38, 3.85 * S],
        [2, 0.78, 3.65 * S],
        [3, 1.0, 3.35 * S]
    ]) {
        const cwMesh = makeMesh(`gantry_catwalk_ring_${idx}`, catwalkGeo, matMetal);
        cwMesh.scale.set(cw, 1, cw);
        cwMesh.position.set(L.gantryX, lowerBaseY + L.gantryLowerH * yFrac, L.gantryZ);
        animGroup.add(cwMesh);
    }
    catwalkGeo.dispose();

    const bracePairs = [
        [[L.gantryX + 1.55 * S, lowerBaseY + 0.5 * S, L.gantryZ + 1.55 * S], [L.gantryX + 1.25 * S, upperBaseY - 0.4 * S, L.gantryZ - 1.25 * S]],
        [[L.gantryX + 1.55 * S, lowerBaseY + 0.5 * S, L.gantryZ - 1.55 * S], [L.gantryX + 1.25 * S, upperBaseY - 0.4 * S, L.gantryZ + 1.25 * S]],
        [[L.gantryX - 1.55 * S, lowerBaseY + 0.5 * S, L.gantryZ + 1.55 * S], [L.gantryX - 1.25 * S, upperBaseY - 0.4 * S, L.gantryZ - 1.25 * S]],
        [[L.gantryX - 1.55 * S, lowerBaseY + 0.5 * S, L.gantryZ - 1.55 * S], [L.gantryX - 1.25 * S, upperBaseY - 0.4 * S, L.gantryZ + 1.25 * S]]
    ];
    for (let bi = 0; bi < bracePairs.length; bi++) {
        makeStrutBetween(`gantry_cross_brace_${bi + 1}`, bracePairs[bi][0], bracePairs[bi][1], 0.14 * S, matHazard, {
            embed: 0.08 * S, radialSeg: 6, parent: animGroup
        });
    }

    const cabY = upperBaseY + L.gantryUpperH * 0.52;
    const controlCab = markNamedPart(makeMesh(
        'gantry_control_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(3.65 * S, 2.35 * S, 3.65 * S, 0.16 * S, 2, 2.45, 1.08)),
        matHull
    ));
    controlCab.position.set(L.gantryX + 0.58 * S, cabY, L.gantryZ + 0.58 * S);
    animGroup.add(controlCab);

    const cabGlass = makeMesh(
        'gantry_cab_viewport',
        makeRoundedBox(3.82 * S, 1.05 * S, 3.82 * S, 0.12 * S, 1, 2.4),
        matGlass,
        false
    );
    cabGlass.position.set(L.gantryX + 0.58 * S, cabY + 0.18 * S, L.gantryZ + 0.58 * S);
    animGroup.add(cabGlass);

    const cabRoof = makeMesh(
        'gantry_cab_roof_cap',
        makeRoundedBox(3.95 * S, 0.36 * S, 3.95 * S, 0.08 * S, 1, 2.4),
        matTrim
    );
    cabRoof.position.set(L.gantryX + 0.58 * S, cabY + 1.28 * S, L.gantryZ + 0.58 * S);
    animGroup.add(cabRoof);

    const spireBaseY = upperBaseY + L.gantryUpperH - 0.08 * S;
    const spireLathe = makeLatheProfile([
        [0, 0],
        [0.78 * S, 0],
        [0.64 * S, L.spireH * 0.18],
        [0.38 * S, L.spireH * 0.55],
        [0.18 * S, L.spireH * 0.92],
        [0.12 * S, L.spireH],
        [0, L.spireH]
    ], 10);
    const spireMast = markNamedPart(makeMesh('gantry_telemetry_spire', spireLathe, matMetal));
    spireMast.position.set(L.gantryX, spireBaseY, L.gantryZ);
    animGroup.add(spireMast);
    spireLathe.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.72 * S) * (1 - 0.65 * t) + 0.10 * S,
        spireBaseY + 0.55 * S,
        spireBaseY + L.spireH - 0.65 * S,
        { turns: 1.5, samples: 24, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    const spireRibbon = markNamedPart(makeMesh('gantry_helical_antenna', ribbonGeo, matHazard));
    spireRibbon.position.set(L.gantryX, 0, L.gantryZ);
    animGroup.add(spireRibbon);
    ribbonGeo.dispose();

    const beaconTopY = spireBaseY + L.spireH + L.rBeacon * 0.72;
    const aviationBeacon = markNamedPart(makeMesh('beacon_core', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    aviationBeacon.position.set(L.gantryX, beaconTopY, L.gantryZ);
    animGroup.add(aviationBeacon);

    const dishLathe = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0.04 * S],
        [L.rDish * 0.58, 0.18 * S],
        [L.rDish, 0.46 * S],
        [L.rDish - 0.08 * S, 0.52 * S],
        [0.18 * S, 0.16 * S],
        [0, 0.14 * S]
    ], 12);
    const commsDish = markNamedPart(makeMesh('gantry_comms_dish', dishLathe, matHull));
    commsDish.position.set(L.gantryX - 1.65 * S, upperBaseY + L.gantryUpperH * 0.78, L.gantryZ + 0.85 * S);
    commsDish.rotation.set(Math.PI * 0.34, 0, Math.PI * 0.24);
    animGroup.add(commsDish);
    dishLathe.dispose();

    makeStrutBetween(
        'gantry_comms_arm',
        [L.gantryX - 0.95 * S, upperBaseY + L.gantryUpperH * 0.68, L.gantryZ + 0.35 * S],
        [L.gantryX - 1.58 * S, upperBaseY + L.gantryUpperH * 0.76, L.gantryZ + 0.82 * S],
        0.18 * S,
        matMetal,
        { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
    );

    const siloPlinth = markNamedPart(makeMesh(
        'pad_silo_plinth',
        makeRoundedBox(4.8 * S, 0.78 * S, 3.2 * S, 0.10 * S, 1, 2.4),
        matConcrete
    ));
    siloPlinth.position.set(6.45 * S, L.plinthH + 0.32 * S, -4.45 * S);
    animGroup.add(siloPlinth);

    const siloLathe = makeLatheProfile([
        [0, 0],
        [L.rSilo * 0.92, 0],
        [L.rSilo, 0.35 * S],
        [L.rSilo, L.siloH - 0.82 * S],
        [L.rSilo * 0.82, L.siloH - 0.32 * S],
        [L.rSilo * 0.42, L.siloH - 0.06 * S],
        [0, L.siloH]
    ], 12);
    const silo1 = markNamedPart(makeMesh('pad_cryo_silo_1', siloLathe, matHull));
    silo1.position.set(5.45 * S, L.plinthH + 0.66 * S, -4.45 * S);
    const silo2 = markNamedPart(makeMesh('pad_cryo_silo_2', siloLathe, matHull));
    silo2.position.set(7.45 * S, L.plinthH + 0.66 * S, -4.45 * S);
    animGroup.add(silo1, silo2);
    siloLathe.dispose();

    const bandGeo = makeRoundedBox(L.rSilo * 2.12, 0.24 * S, L.rSilo * 2.12, 0.06 * S, 1, 2.4);
    for (const [idx, sx] of [[1, 5.45], [2, 7.45]]) {
        const sBand = makeMesh(`pad_silo_band_${idx}`, bandGeo, matHazard);
        sBand.position.set(sx * S, L.plinthH + 0.66 * S + L.siloH * 0.56, -4.45 * S);
        animGroup.add(sBand);
    }
    bandGeo.dispose();

    makeStrutBetween('pad_cryo_pipe_1', [5.45 * S, L.plinthH + 1.35 * S, -3.55 * S], [4.15 * S, L.plinthH + 0.85 * S, -2.15 * S], 0.16 * S, matMetal, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pad_cryo_pipe_2', [7.45 * S, L.plinthH + 1.35 * S, -3.55 * S], [5.45 * S, L.plinthH + 0.85 * S, -2.45 * S], 0.16 * S, matMetal, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });

    const rearVent = markNamedPart(makeMesh('pad_rear_generator_housing', makeRoundedBox(4.2 * S, 1.85 * S, 1.95 * S, 0.14 * S, 1, 2.4), matTrim));
    rearVent.position.set(0.35 * S, L.plinthH + 0.85 * S, -L.rDeck * 0.94);
    animGroup.add(rearVent);

    const exhaustGeo = makeRoundedBox(0.88 * S, 1.15 * S, 0.65 * S, 0.08 * S, 1, 2.4);
    for (const [tag, ex] of [['l', -0.85], ['r', 1.55]]) {
        const exh = makeMesh(`pad_rear_exhaust_${tag}`, exhaustGeo, matMetal);
        exh.position.set(ex * S, L.plinthH + 1.25 * S, -L.rDeck * 0.94 - 0.72 * S);
        animGroup.add(exh);
    }
    exhaustGeo.dispose();

    if (hasUmbilicalArm) {
        const armY = lowerBaseY + L.gantryLowerH * 0.82;
        const armEndX = -1.65 * S;
        const armEndZ = -1.25 * S;
        makeStrutBetween('gantry_umbilical_bridge', [L.gantryX + 0.9 * S, armY, L.gantryZ + 0.7 * S], [armEndX, armY, armEndZ], [0.42 * S, 0.36 * S], matHull, {
            embed: 0.15 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('gantry_umbilical_cable_1', [L.gantryX + 0.8 * S, upperBaseY + 2.4 * S, L.gantryZ + 0.6 * S], [armEndX - 0.35 * S, armY + 0.28 * S, armEndZ - 0.25 * S], 0.08 * S, matMetal, {
            embed: 0.08 * S, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween('gantry_umbilical_strut_bot', [L.gantryX + 0.9 * S, armY - 2.6 * S, L.gantryZ + 0.7 * S], [armEndX - 0.65 * S, armY - 0.22 * S, armEndZ - 0.45 * S], 0.14 * S, matHazard, {
            embed: 0.10 * S, radialSeg: 6, parent: animGroup
        });
        const dockCollar = markNamedPart(makeMesh('gantry_umbilical_collar', makeRoundedBox(1.25 * S, 1.35 * S, 1.25 * S, 0.14 * S, 1, 2.4), matHazard));
        dockCollar.position.set(armEndX, armY, armEndZ);
        animGroup.add(dockCollar);
        const counterweight = makeMesh('gantry_counterweight_block', makeRoundedBox(1.85 * S, 1.35 * S, 1.65 * S, 0.12 * S, 1, 2.4), matTrim);
        counterweight.position.set(L.gantryX - 2.05 * S, armY, L.gantryZ - 1.15 * S);
        animGroup.add(counterweight);
    }

    if (hasFloodlights) {
        const mastGeo = makeRoundedBox(0.38 * S, 3.8 * S, 0.38 * S, 0.06 * S, 1, 2.4, 0.78);
        const headGeo = makeRoundedBox(0.95 * S, 0.48 * S, 0.62 * S, 0.08 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.76 * S, 0.28 * S, 0.16 * S, 0.04 * S, 1, 2.4);
        const corners = [
            ['fl', -0.76, 0.76, -Math.PI * 0.25],
            ['fr', 0.76, 0.76, Math.PI * 0.25],
            ['br', 0.78, -0.76, Math.PI * 0.75],
            ['bl', -0.78, 0.22, -Math.PI * 0.5]
        ];
        for (const [tag, xr, zr, yaw] of corners) {
            const mast = makeMesh(`pad_floodlight_mast_${tag}`, mastGeo, matTrim);
            placeOnPlinth(mast, plinth, { xRatio: xr, zRatio: zr, margin: 0.35 * S, embed: 0.08 * S });
            animGroup.add(mast);
            const head = makeMesh(`pad_floodlight_head_${tag}`, headGeo, matHull);
            head.position.set(mast.position.x, mast.position.y + 1.98 * S, mast.position.z);
            head.rotation.y = yaw;
            const lens = makeMesh(`pad_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(
                mast.position.x - Math.sin(yaw) * 0.28 * S,
                mast.position.y + 1.92 * S,
                mast.position.z - Math.cos(yaw) * 0.28 * S
            );
            lens.rotation.y = yaw;
            animGroup.add(head, lens);
        }
        mastGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth * 0.94 + 2.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.gantryX, beaconTopY + L.rBeacon + 0.25 * S, L.gantryZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pad_center_fx', animGroup, [0, L.deckTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });

    addAutoCollider([plinth, deck, frontRamp], { name: 'col_pad_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([gantryBase, gantryLower, gantryUpper, controlCab], { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([siloPlinth, silo1, silo2], { name: 'col_cryo_silos', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}