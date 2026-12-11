// Asset: space_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal orbital launchpad + asymmetric umbilical gantry tower + control bunker + propellant farm
// Rig: static_diorama | Sub-Archetype: 16D_world_landmark | Pivot: bottom-center (alignMode: bottom-only)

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
    placement: { surface: 'floor', clearanceRadius: 12.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'landing_zone', 'night_beacon'],
    sceneTags: ['space', 'landing_pad', 'launchpad', 'starport', 'sci_fi', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_hazard', 'deep_slate_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasUmbilicalArm: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Launchpad',
            values: { colorway: 'orbital_white', accentColor: '', towerHeightRatio: 1.0, hasUmbilicalArm: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frontier Pad',
            values: { colorway: 'titanium_hazard', accentColor: '', towerHeightRatio: 0.85, hasUmbilicalArm: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy Lifter Complex',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', towerHeightRatio: 1.15, hasUmbilicalArm: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Launch Beacon',
            values: { colorway: 'deep_slate_cyan', accentColor: '#00E5FF', towerHeightRatio: 1.05, hasUmbilicalArm: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Hazard Pad',
            values: { colorway: 'titanium_hazard', accentColor: '#00E5FF', towerHeightRatio: 0.95, hasUmbilicalArm: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_shuttle_craft', 'space_cargo_rover', 'lunar_comm_array', 'starport_fuel_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_hazard', 'deep_slate_cyan'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.15, 1.0);
    const hasUmbilicalArm = options.hasUmbilicalArm !== undefined ? Boolean(options.hasUmbilicalArm) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasUmbilicalArm, hasFloodlights, nightMode, scale: S });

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
        orbital_white: {
            hull: '#E6ECF2',
            concrete: '#6F7784',
            steel: '#3A414A',
            trim: '#D97B29',
            glass: '#7CCBF2',
            glow: '#00E5FF',
            beacon: '#FF9E2C'
        },
        titanium_hazard: {
            hull: '#B8C4D0',
            concrete: '#5E6570',
            steel: '#2E343D',
            trim: '#E0A228',
            glass: '#6EB8D6',
            glow: '#FF9E2C',
            beacon: '#FF3B6B'
        },
        deep_slate_cyan: {
            hull: '#4B5566',
            concrete: '#3B424E',
            steel: '#232830',
            trim: '#9BA9BA',
            glass: '#62C8E8',
            glow: '#00E5FF',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        rPlinth: 10.2 * S,
        plinthH: 1.40 * S,
        rDeck: 9.1 * S,
        deckH: 1.02 * S,
        deckTopY: 2.38 * S,
        rBlast: 6.3 * S,
        blastH: 0.16 * S,
        blastTopY: 2.50 * S,
        rampW: 4.4 * S,
        rampLen: 4.8 * S,
        towerX: -8.2 * S,
        towerZ: -1.6 * S,
        towerW: 4.1 * S,
        towerD: 4.1 * S,
        towerH: 23.6 * S * towerHeightRatio,
        mastH: 3.6 * S,
        bunkerX: 6.8 * S,
        bunkerZ: -5.8 * S,
        bunkerW: 4.2 * S,
        bunkerH: 2.6 * S,
        bunkerD: 3.4 * S,
        rTank: 1.05 * S,
        tankLen: 4.2 * S,
        rBeacon: 0.34 * S
    });

    const matHull = makeMat('mat_pad_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines'
    });
    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matSteel = makeMat('mat_pad_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_pad_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_pad_hull) matByName.mat_pad_hull.color.set(p.hull);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_glass) matByName.mat_pad_glass.color.set(p.glass);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.32);
            setNightEmissive(matByName.mat_pad_glow, g, 1.65);
        }
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(b);
            setDayEmissive(matByName.mat_pad_beacon, b, 0.45);
            setNightEmissive(matByName.mat_pad_beacon, b, 1.85);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    // 1. Primary Octagonal Plinth, Upper Deck & Central Blast Plate
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.14 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.35 * S
    }));
    const plinth = markNamedPart(makeMesh('pad_foundation_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.10 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.28 * S
    }));
    const deck = markNamedPart(makeMesh('pad_landing_deck', deckGeo, matHull));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.04 * S, 0);
    animGroup.add(deck);
    deckGeo.dispose();

    const blastGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBlast), L.blastH, 0.04 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.20 * S
    }));
    const blastPlate = markNamedPart(makeMesh('pad_blast_plate', blastGeo, matSteel));
    blastPlate.position.set(0, L.deckTopY + L.blastH * 0.5 - 0.04 * S, 0);
    animGroup.add(blastPlate);
    blastGeo.dispose();

    // 512px Circular Landing Target Marking Decal
    const matTargetDecal = makeCanvasDecal('mat_pad_target_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B313B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 22;
        ctx2d.setLineDash([42, 22]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.fillRect(cx - 72, cy - 82, 26, 164);
        ctx2d.fillRect(cx + 46, cy - 82, 26, 164);
        ctx2d.fillRect(cx - 56, cy - 14, 112, 28);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD-01', cx, cy + 128, w * 0.46);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('pad_landing_target_decal', blastPlate, matTargetDecal, [L.rBlast * 1.66, L.rBlast * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 2. Front Boarding & Cargo Access Ramp (+Z)
    const rampPitch = Math.atan2(L.deckTopY - 0.16 * S, L.rampLen);
    const rampHyp = Math.hypot(L.rampLen, L.deckTopY - 0.16 * S);
    const rampStartZ = L.rDeck * 0.90;
    const rampMidZ = rampStartZ + L.rampLen * 0.5;
    const rampMidY = (L.deckTopY + 0.12 * S) * 0.5 - 0.14 * S;

    const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.34 * S, rampHyp, 0.06 * S, 1, 2.4));
    const ramp = markNamedPart(makeMesh('pad_front_access_ramp', rampGeo, matConcrete));
    ramp.position.set(0, rampMidY, rampMidZ);
    ramp.rotation.x = rampPitch;
    animGroup.add(ramp);
    rampGeo.dispose();

    const thresholdGeo = makeRoundedBox(L.rampW + 0.32 * S, 0.24 * S, 0.72 * S, 0.05 * S, 1, 2.4);
    const threshold = makeMesh('pad_ramp_threshold', thresholdGeo, matTrim);
    threshold.position.set(0, 0.12 * S, rampStartZ + L.rampLen + 0.12 * S);
    animGroup.add(threshold);
    thresholdGeo.dispose();

    const railGeo = makeRoundedBox(0.28 * S, 0.62 * S, rampHyp - 0.12 * S, 0.05 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`pad_ramp_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sx * (L.rampW * 0.5 + 0.10 * S), rampMidY + 0.34 * S, rampMidZ);
        rail.rotation.x = rampPitch;
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 3. Four Perimeter Blast Deflector Vents
    const ventFrameGeo = makeRecessedPanel(3.4 * S, 1.05 * S, 0.90 * S, 0.22 * S, 0.55 * S, 0.05 * S);
    const ventGrateGeo = makeRoundedBox(2.75 * S, 0.52 * S, 0.18 * S, 0.03 * S, 1, 2.3);
    const ventAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [vi, ang] of ventAngles.entries()) {
        const vr = L.rPlinth * 0.89;
        const vx = Math.sin(ang) * vr;
        const vz = Math.cos(ang) * vr;
        const vFrame = makeMesh(`pad_blast_vent_${vi + 1}`, ventFrameGeo, matSteel);
        vFrame.position.set(vx, L.plinthH * 0.56, vz);
        vFrame.rotation.y = ang;
        animGroup.add(vFrame);

        const vGrate = makeMesh(`pad_blast_grate_${vi + 1}`, ventGrateGeo, matTrim);
        vGrate.position.set(vx + Math.sin(ang) * 0.10 * S, L.plinthH * 0.56, vz + Math.cos(ang) * 0.10 * S);
        vGrate.rotation.y = ang;
        animGroup.add(vGrate);
    }
    ventFrameGeo.dispose();
    ventGrateGeo.dispose();

    // 4. Eight Perimeter Landing Guidance Lights
    const guideBaseGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.56 * S, 0.06 * S, 1, 2.4);
    const guideLensGeo = new THREE.CylinderGeometry(0.16 * S, 0.20 * S, 0.12 * S, 8);
    for (let gi = 0; gi < 8; gi++) {
        const ang = gi * (Math.PI / 4);
        const gr = L.rBlast + 1.35 * S;
        const gx = Math.sin(ang) * gr;
        const gz = Math.cos(ang) * gr;
        const gBase = makeMesh(`pad_guide_housing_${gi + 1}`, guideBaseGeo, matSteel);
        gBase.position.set(gx, L.deckTopY + 0.08 * S, gz);
        gBase.rotation.y = ang;
        animGroup.add(gBase);

        const gLens = makeMesh(`pad_guide_lens_${gi + 1}`, guideLensGeo, matGlow, false);
        gLens.position.set(gx, L.deckTopY + 0.21 * S, gz);
        animGroup.add(gLens);
    }
    guideBaseGeo.dispose();
    guideLensGeo.dispose();

    // 5. Hero Asymmetric Umbilical Gantry Tower (-X side)
    const towerBaseH = L.deckTopY + 0.32 * S;
    const towerBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.95 * S, towerBaseH, L.towerD + 0.95 * S, 0.14 * S, 2, 2.4));
    const towerBase = markNamedPart(makeMesh('gantry_tower_plinth', towerBaseGeo, matConcrete));
    towerBase.position.set(L.towerX, towerBaseH * 0.5, L.towerZ);
    animGroup.add(towerBase);
    towerBaseGeo.dispose();

    const towerStartY = towerBaseH - 0.10 * S;
    const towerTopY = towerStartY + L.towerH;
    const colOffX = L.towerW * 0.44;
    const colOffZ = L.towerD * 0.44;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.towerH, 0.56 * S, 0.08 * S, 1, 2.4, 0.86));
    const colOffsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [ci, [sx, sz]] of colOffsets.entries()) {
        const col = makeMesh(`gantry_column_${ci + 1}`, colGeo, matSteel);
        col.position.set(L.towerX + sx * colOffX, towerStartY + L.towerH * 0.5, L.towerZ + sz * colOffZ);
        animGroup.add(col);
    }
    colGeo.dispose();

    // Recessed Elevator Core Shaft & Status Strips
    const shaftH = L.towerH - 0.50 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.44, shaftH, L.towerD * 0.44, 0.10 * S, 1, 2.45));
    const shaft = markNamedPart(makeMesh('gantry_elevator_core', shaftGeo, matHull));
    shaft.position.set(L.towerX, towerStartY + shaftH * 0.5, L.towerZ);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const stripGeo = makeRoundedBox(0.16 * S, shaftH * 0.82, 0.08 * S, 0.02 * S, 1, 2.2);
    for (const [si, sx, sz, ry] of [
        [1, 0, L.towerD * 0.23, 0],
        [2, 0, -L.towerD * 0.23, Math.PI],
        [3, L.towerW * 0.23, 0, Math.PI * 0.5],
        [4, -L.towerW * 0.23, 0, -Math.PI * 0.5]
    ]) {
        const strip = makeMesh(`gantry_core_strip_${si}`, stripGeo, matGlow, false);
        strip.position.set(L.towerX + sx, towerStartY + shaftH * 0.5, L.towerZ + sz);
        strip.rotation.y = ry;
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // 5 Stepped Gantry Service Decks + Cross-Bracing Struts
    const deckLevels = 5;
    const gDeckGeo = makeRoundedBox(L.towerW + 0.46 * S, 0.38 * S, L.towerD + 0.46 * S, 0.07 * S, 1, 2.4);
    for (let di = 1; di <= deckLevels; di++) {
        const y0 = towerStartY + L.towerH * ((di - 1) / deckLevels);
        const y1 = towerStartY + L.towerH * (di / deckLevels);
        const gDeck = makeMesh(`gantry_service_deck_${di}`, gDeckGeo, di === deckLevels ? matTrim : matHull);
        gDeck.position.set(L.towerX, y1, L.towerZ);
        animGroup.add(gDeck);

        // Cross braces on front (+Z) and back (-Z), offset slightly in Z to prevent coplanar clipping
        for (const [bi, sz] of [[1, 1], [2, -1]]) {
            const bz = L.towerZ + sz * colOffZ;
            const pA1 = [L.towerX - colOffX, y0 + 0.25 * S, bz + sz * 0.04 * S];
            const pB1 = [L.towerX + colOffX, y1 - 0.25 * S, bz + sz * 0.04 * S];
            const pA2 = [L.towerX + colOffX, y0 + 0.25 * S, bz - sz * 0.04 * S];
            const pB2 = [L.towerX - colOffX, y1 - 0.25 * S, bz - sz * 0.04 * S];
            makeStrutBetween(`gantry_brace_${di}_${bi}a`, pA1, pB1, 0.09 * S, matTrim, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`gantry_brace_${di}_${bi}b`, pA2, pB2, 0.09 * S, matTrim, { embed: 0.05 * S, radialSeg: 6, parent: animGroup });
        }
    }
    gDeckGeo.dispose();

    // Gantry Crown Machinery House, Radar Dish & Lightning Spire
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.72, 1.35 * S, L.towerD * 0.72, 0.12 * S, 2, 2.45));
    const crownCap = markNamedPart(makeMesh('gantry_crown_housing', crownCapGeo, matHull));
    crownCap.position.set(L.towerX, towerTopY + 0.80 * S, L.towerZ);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const dishPedGeo = makeRoundedBox(0.65 * S, 0.75 * S, 0.65 * S, 0.06 * S, 1, 2.4);
    const dishPed = makeMesh('gantry_radar_pedestal', dishPedGeo, matSteel);
    dishPed.position.set(L.towerX + 0.85 * S, towerTopY + 1.75 * S, L.towerZ + 0.75 * S);
    animGroup.add(dishPed);
    dishPedGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [0.72 * S, 0.22 * S], [0.98 * S, 0.46 * S],
        [0.92 * S, 0.50 * S], [0.64 * S, 0.28 * S], [0.18 * S, 0.12 * S], [0, 0.10 * S]
    ], 14);
    const radarDish = markNamedPart(makeMesh('gantry_radar_dish', dishGeo, matHull));
    radarDish.position.set(L.towerX + 0.85 * S, towerTopY + 2.25 * S, L.towerZ + 0.85 * S);
    radarDish.rotation.set(0.65, -0.45, 0);
    animGroup.add(radarDish);
    dishGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.22 * S, L.mastH * 0.35], [0.11 * S, L.mastH * 0.85], [0.06 * S, L.mastH], [0, L.mastH]
    ], 10);
    const spire = markNamedPart(makeMesh('gantry_lightning_spire', spireGeo, matTrim));
    spire.position.set(L.towerX - 0.60 * S, towerTopY + 1.38 * S, L.towerZ - 0.50 * S);
    animGroup.add(spire);
    spireGeo.dispose();

    const spireTopY = towerTopY + 1.38 * S + L.mastH;
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const aviationBeacon = markNamedPart(makeMesh('gantry_aviation_beacon', beaconGeo, matBeacon, false));
    aviationBeacon.position.set(L.towerX - 0.60 * S, spireTopY + L.rBeacon * 0.65, L.towerZ - 0.50 * S);
    animGroup.add(aviationBeacon);
    beaconGeo.dispose();

    // 6. Optional Cantilevered Crew Umbilical Arm (structure knob)
    if (hasUmbilicalArm) {
        const armY = towerStartY + L.towerH * 0.60;
        const armLen = 7.4 * S;
        const armStartX = L.towerX + L.towerW * 0.36;
        const armMidX = armStartX + armLen * 0.5;

        const armTunnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 1.55 * S, 1.65 * S, 0.14 * S, 2, 2.45));
        const armTunnel = markNamedPart(makeMesh('gantry_umbilical_arm', armTunnelGeo, matHull));
        armTunnel.position.set(armMidX, armY, L.towerZ);
        animGroup.add(armTunnel);
        armTunnelGeo.dispose();

        const collarGeo = makeRecessedPanel(0.55 * S, 1.80 * S, 1.90 * S, 0.24 * S, 0.32 * S, 0.05 * S, { upAxis: '+x' });
        const armCollar = markNamedPart(makeMesh('gantry_umbilical_collar', collarGeo, matTrim));
        armCollar.position.set(armStartX + armLen + 0.14 * S, armY, L.towerZ);
        animGroup.add(armCollar);
        collarGeo.dispose();

        const armWinGeo = makeRoundedBox(armLen * 0.68, 0.38 * S, 0.08 * S, 0.03 * S, 1, 2.2);
        for (const sz of [-1, 1]) {
            const aWin = makeMesh(`gantry_arm_window_${sz > 0 ? 'f' : 'b'}`, armWinGeo, matGlow, false);
            aWin.position.set(armMidX, armY + 0.12 * S, L.towerZ + sz * (1.65 * 0.5 * S + 0.02 * S));
            animGroup.add(aWin);
        }
        armWinGeo.dispose();

        for (const sz of [-1, 1]) {
            const pTower = [L.towerX + colOffX, armY - 3.6 * S, L.towerZ + sz * 0.68 * S];
            const pArm = [armStartX + armLen * 0.66, armY - 0.70 * S, L.towerZ + sz * 0.68 * S];
            makeStrutBetween(`gantry_arm_brace_${sz > 0 ? 'f' : 'b'}`, pTower, pArm, 0.15 * S, matSteel, {
                embed: 0.08 * S, radialSeg: 8, parent: animGroup
            });
        }

        const hoseGeo = makeTaperedTube([
            [L.towerX + colOffX, armY - 1.2 * S, L.towerZ + 0.95 * S],
            [armStartX + armLen * 0.38, armY - 2.35 * S, L.towerZ + 1.05 * S],
            [armStartX + armLen * 0.78, armY - 1.85 * S, L.towerZ + 0.92 * S],
            [armStartX + armLen * 0.92, armY - 0.65 * S, L.towerZ + 0.72 * S]
        ], 0.14 * S, 14, 8);
        const cryoHose = makeMesh('gantry_cryo_conduit', hoseGeo, matTrim);
        animGroup.add(cryoHose);
        hoseGeo.dispose();
    }

    // 7. Launch Control Bunker (+X, -Z flank)
    const bunkerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.45, 0.88));
    const bunkerBody = markNamedPart(makeMesh('pad_control_bunker', bunkerBodyGeo, matHull));
    bunkerBody.position.set(L.bunkerX, L.deckTopY + L.bunkerH * 0.5 - 0.06 * S, L.bunkerZ);
    bunkerBody.rotation.y = -0.58;
    animGroup.add(bunkerBody);
    bunkerBodyGeo.dispose();

    const bunkerFrameGeo = makeRecessedPanel(2.85 * S, 1.05 * S, 0.42 * S, 0.18 * S, 0.28 * S, 0.04 * S);
    const bunkerFrame = makeMesh('bunker_viewport_frame', bunkerFrameGeo, matSteel);
    bunkerFrame.position.set(0, 0.24 * S, L.bunkerD * 0.48 + 0.06 * S);
    bunkerBody.add(bunkerFrame);
    bunkerFrameGeo.dispose();

    const bunkerGlassGeo = makeRoundedBox(2.42 * S, 0.66 * S, 0.10 * S, 0.02 * S, 1, 2.2);
    const bunkerGlass = makeMesh('bunker_viewport_glass', bunkerGlassGeo, matGlass, false);
    bunkerGlass.position.set(0, 0.24 * S, L.bunkerD * 0.48 + 0.08 * S);
    bunkerBody.add(bunkerGlass);
    bunkerGlassGeo.dispose();

    const bunkerRoofGeo = makeRoundedBox(L.bunkerW * 0.84, 0.26 * S, L.bunkerD * 0.84, 0.06 * S, 1, 2.4);
    const bunkerRoof = makeMesh('bunker_roof_cap', bunkerRoofGeo, matTrim);
    bunkerRoof.position.set(0, L.bunkerH * 0.5 + 0.10 * S, 0);
    bunkerBody.add(bunkerRoof);
    bunkerRoofGeo.dispose();

    const bunkerAntGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.04 * S, 2.2 * S], [0, 2.2 * S]], 8);
    const bunkerAnt = makeMesh('bunker_comms_antenna', bunkerAntGeo, matSteel);
    bunkerAnt.position.set(L.bunkerW * 0.24, L.bunkerH * 0.5 + 0.18 * S, -L.bunkerD * 0.20);
    bunkerBody.add(bunkerAnt);
    bunkerAntGeo.dispose();

    // 512px Control Bunker Identification Signage Plaque
    const matSignDecal = makeCanvasDecal('mat_bunker_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL PAD-01', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = '#D6DEE8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('BLAST CLEARANCE ZONE', w * 0.5, h * 0.76, w - 72);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('bunker_sign_plaque', bunkerBody, matSignDecal, [2.45 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, -0.68 * S], surfaceOffset: 0.025 * S, parent: bunkerBody
    });

    // 8. Rear Cryogenic Propellant Storage Tanks (-Z flank for back_34 detail)
    const tankProfileGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5],
        [L.rTank * 0.65, -L.tankLen * 0.48],
        [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.36],
        [L.rTank * 0.65, L.tankLen * 0.48],
        [0, L.tankLen * 0.5]
    ], 14);
    tankProfileGeo.rotateZ(Math.PI * 0.5);
    const cradleGeo = makeRoundedBox(0.45 * S, 0.95 * S, L.rTank * 1.65, 0.06 * S, 1, 2.4);
    for (const [ti, tx] of [[1, -2.5 * S], [2, 2.1 * S]]) {
        const tz = -L.rDeck * 0.88;
        const tank = markNamedPart(makeMesh(`pad_propellant_tank_${ti}`, tankProfileGeo, matHull));
        tank.position.set(tx, L.deckTopY + L.rTank * 0.88, tz);
        animGroup.add(tank);

        for (const [ci, cxOff] of [[1, -1.15 * S], [2, 1.15 * S]]) {
            const cradle = makeMesh(`pad_tank_cradle_${ti}_${ci}`, cradleGeo, matSteel);
            cradle.position.set(tx + cxOff, L.deckTopY + 0.38 * S, tz);
            animGroup.add(cradle);
        }
        makeStrutBetween(`pad_tank_pipe_${ti}`, [tx, L.deckTopY + 0.55 * S, tz + L.rTank * 0.75], [tx, L.deckTopY + 0.12 * S, tz + L.rTank * 1.45], 0.16 * S, matTrim, {
            embed: 0.06 * S, radialSeg: 8, parent: animGroup
        });
    }
    tankProfileGeo.dispose();
    cradleGeo.dispose();

    // 9. Optional Perimeter Floodlight Pylons (structure knob)
    if (hasFloodlights) {
        const flBaseGeo = makeRoundedBox(0.95 * S, 0.65 * S, 0.95 * S, 0.08 * S, 1, 2.4);
        const flMastGeo = makeRoundedBox(0.32 * S, 4.4 * S, 0.32 * S, 0.05 * S, 1, 2.4, 0.72);
        const flHeadGeo = makeRoundedBox(1.15 * S, 0.58 * S, 0.48 * S, 0.06 * S, 1, 2.4);
        const flLensGeo = makeRoundedBox(0.92 * S, 0.34 * S, 0.08 * S, 0.02 * S, 1, 2.2);

        const pylonSpecs = [
            { tag: 'fl', xr: 0.78, zr: 0.78, yaw: -Math.PI * 0.75 },
            { tag: 'fr', xr: -0.78, zr: 0.78, yaw: Math.PI * 0.75 },
            { tag: 'br', xr: 0.84, zr: -0.20, yaw: -Math.PI * 0.5 },
            { tag: 'bl', xr: -0.52, zr: -0.84, yaw: 0.35 }
        ];
        for (const ps of pylonSpecs) {
            const flBase = makeMesh(`pad_flood_base_${ps.tag}`, flBaseGeo, matSteel);
            placeOnPlinth(flBase, plinth, { xRatio: ps.xr, zRatio: ps.zr, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(flBase);

            const flMast = makeMesh(`pad_flood_mast_${ps.tag}`, flMastGeo, matHull);
            flMast.position.set(flBase.position.x, flBase.position.y + 2.42 * S, flBase.position.z);
            flMast.rotation.y = ps.yaw;
            animGroup.add(flMast);

            const flHead = makeMesh(`pad_flood_head_${ps.tag}`, flHeadGeo, matSteel);
            flHead.position.set(flBase.position.x, flBase.position.y + 4.72 * S, flBase.position.z);
            flHead.rotation.set(0.38, ps.yaw, 0);
            animGroup.add(flHead);

            const flLens = makeMesh(`pad_flood_lens_${ps.tag}`, flLensGeo, matGlow, false);
            flLens.position.set(0, 0, 0.24 * S);
            flHead.add(flLens);
        }
        flBaseGeo.dispose();
        flMastGeo.dispose();
        flHeadGeo.dispose();
        flLensGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, rampStartZ + L.rampLen + 0.65 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.towerX - 0.60 * S, spireTopY + L.rBeacon + 0.35 * S, L.towerZ - 0.50 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('pad_center', animGroup, [0, L.blastTopY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_impact']
    });

    addCollider({
        name: 'col_pad_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.rPlinth * 0.96, L.deckTopY * 0.5, L.rPlinth * 0.96],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gantry_tower',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX, (towerTopY + 1.4 * S) * 0.5, L.towerZ],
        halfExtents: [L.towerW * 0.62, (towerTopY + 1.4 * S) * 0.5, L.towerD * 0.62],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_control_bunker',
        type: 'box',
        parentNode: animGroup,
        center: [L.bunkerX, L.deckTopY + L.bunkerH * 0.5, L.bunkerZ],
        rot: [0, -0.58, 0],
        halfExtents: [L.bunkerW * 0.52, L.bunkerH * 0.55, L.bunkerD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_access_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, rampMidY, rampMidZ],
        rot: [rampPitch, 0, 0],
        halfExtents: [L.rampW * 0.55, 0.30 * S, rampHyp * 0.5],
        layer: 'architecture'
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
        rigMetrics: {}
    });
}