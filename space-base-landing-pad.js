// Asset: space_base_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 24-34m Asymmetric Spaceport Landing Pad (16D_world_landmark) with Control Tower, Umbilical Gantry, Cryo Tank Farm & Blast Deflectors
// Zeroed static_diorama rig | 5-tier PBR roughness ladder | 512px pad & bay decals | nightMode beacon uplighting

export const meta = {
    id: 'space_base_landing_pad',
    name: 'Space Base Landing Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'landing_zone', 'refuel_station'],
    sceneTags: ['space', 'launchpad', 'landing_pad', 'scifi', 'starport', 'landmark', 'colony'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'mars_colony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasServiceGantry: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Starport Pad',
            values: { colorway: 'orbital_white', accentColor: '', gantryHeight: 1.0, hasServiceGantry: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Auxiliary Pad',
            values: { colorway: 'mars_colony', accentColor: '', gantryHeight: 0.85, hasServiceGantry: false, hasFloodlights: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Heavy Launch Complex',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', gantryHeight: 1.1, hasServiceGantry: true, hasFloodlights: true, nightMode: false, scale: 1.04 }
        },
        night_or_state: {
            label: 'Night Approach Beacon',
            values: { colorway: 'titanium_slate', accentColor: '#00E5FF', gantryHeight: 1.05, hasServiceGantry: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Apron Pad',
            values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', gantryHeight: 0.95, hasServiceGantry: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_cargo_shuttle', 'lunar_habitat_dome', 'spaceport_fuel_crawler', 'deep_space_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'mars_colony'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeight = clamp(options.gantryHeight, 0.85, 1.15, 1.0);
    const hasServiceGantry = options.hasServiceGantry !== undefined ? Boolean(options.hasServiceGantry) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, gantryHeight, hasServiceGantry, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E8EDF2',
            concrete: '#5E6670',
            dark: '#2F3640',
            metal: '#B8C4D0',
            hazard: '#E88B28',
            glass: '#7CC6E8',
            glow: '#00E5FF'
        },
        titanium_slate: {
            hull: '#5A6575',
            concrete: '#3B424D',
            dark: '#222730',
            metal: '#C2CDD8',
            hazard: '#F0A230',
            glass: '#6CB8DC',
            glow: '#00E5FF'
        },
        mars_colony: {
            hull: '#D8C7B4',
            concrete: '#7D6050',
            dark: '#3D312C',
            metal: '#B6BFC8',
            hazard: '#D95B38',
            glass: '#89C8DE',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gantryHeight,
        plinthW: 20.4 * S,
        plinthD: 20.4 * S,
        plinthH: 1.30 * S,
        apronW: 18.6 * S,
        apronD: 18.6 * S,
        apronH: 1.30 * S,
        deckTopY: 2.60 * S,
        rPad: 6.8 * S,
        padThick: 0.36 * S,
        padCenterX: 1.1 * S,
        padCenterZ: 1.1 * S,
        towerX: -6.3 * S,
        towerZ: -6.1 * S,
        towerBaseW: 4.5 * S,
        towerBaseH: 3.0 * S,
        towerW: 3.4 * S,
        towerH: 18.5 * S * gantryHeight,
        bridgeW: 4.8 * S,
        bridgeD: 4.8 * S,
        bridgeH: 3.0 * S,
        spireH: 5.6 * S * gantryHeight,
        tankFarmX: 6.4 * S,
        tankFarmZ: -6.4 * S,
        rTank: 1.45 * S,
        tankH: 6.6 * S,
        rBeacon: 0.36 * S,
        rDish: 1.35 * S,
        rMast: 0.34 * S,
        sm: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matHull = makeMat('mat_pad_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_pad_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_pad_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.04
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_pad_beacon_red', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.40,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.85
    });

    const matPadMarking = makeCanvasDecal('mat_pad_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#E8EDF2';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([36, 22]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.fillRect(cx - 72, cy - 92, 30, 184);
        ctx2d.fillRect(cx + 42, cy - 92, 30, 184);
        ctx2d.fillRect(cx - 72, cy - 16, 144, 32);

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD-01', cx, cy + 148, w * 0.5);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.65, metalness: 0.04 });

    const matPlaque = makeCanvasDecal('mat_pad_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 40, 26, h - 80);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 50px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('STARPORT PAD 01', 84, 96, w - 120);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ORBITAL SECTOR // CLEARANCE', 84, 144, w - 120);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_hull) matByName.mat_pad_hull.color.set(p.hull);
        if (matByName.mat_pad_dark) matByName.mat_pad_dark.color.set(p.dark);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_glass) matByName.mat_pad_glass.color.set(p.glass);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.35);
            setNightEmissive(matByName.mat_pad_glow, g, 1.65);
        }
        if (matByName.mat_pad_plaque) {
            setDayEmissive(matByName.mat_pad_plaque, g, 0.22);
            setNightEmissive(matByName.mat_pad_plaque, g, 1.15);
        }
    });

    const padBaseGroup = makeGroup('pad_base_group');
    const towerGroup = makeGroup('control_tower_group');
    const tankFarmGroup = makeGroup('cryo_tank_farm_group');
    animGroup.add(padBaseGroup, towerGroup, tankFarmGroup);

    // ---- 1. Stepped Foundation Plinth & Elevated Blast Apron ----
    const plinth = markNamedPart(makeMesh(
        'pad_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.18 * S, 2, L.sm)),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    padBaseGroup.add(plinth);

    const apron = markNamedPart(makeMesh(
        'pad_blast_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.16 * S, 2, L.sm, 0.96)),
        matDark
    ));
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.03 * S, 0);
    padBaseGroup.add(apron);

    // ---- 2. Octagonal Armored Landing Deck + Exhaust Grate + Target Decal ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPad, Math.sin(a) * L.rPad]);
    }
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.padThick, 0.08 * S, { axis: 'y', bevelSegments: 2 }));
    const landingDeck = markNamedPart(makeMesh('pad_landing_deck', deckGeo, matHull));
    landingDeck.position.set(L.padCenterX, L.deckTopY + L.padThick * 0.5 - 0.04 * S, L.padCenterZ);
    padBaseGroup.add(landingDeck);
    deckGeo.dispose();

    const deckSurfaceY = L.deckTopY + L.padThick - 0.04 * S;

    const grateGeo = makeRecessedPanel(3.2 * S, 0.26 * S, 3.2 * S, 0.28 * S, 0.14 * S, 0.04 * S, { upAxis: '+y' });
    const blastGrate = markNamedPart(makeMesh('pad_exhaust_grate', grateGeo, matDark));
    blastGrate.position.set(L.padCenterX, deckSurfaceY + 0.04 * S, L.padCenterZ);
    padBaseGroup.add(blastGrate);
    grateGeo.dispose();

    mountSurfaceDecal('pad_target_emblem', landingDeck, matPadMarking, [L.rPad * 1.48, L.rPad * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: padBaseGroup
    });

    // Perimeter Landing Guidance Markers (8 around octagon) & 4 Corner Bumpers
    const markerBaseGeo = makeRoundedBox(0.68 * S, 0.24 * S, 0.42 * S, 0.05 * S, 1, 2.4);
    const markerLensGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI / 4);
        const mx = L.padCenterX + Math.cos(ang) * (L.rPad * 0.96);
        const mz = L.padCenterZ + Math.sin(ang) * (L.rPad * 0.96);
        const mBase = makeMesh(`pad_guide_housing_${i + 1}`, markerBaseGeo, matDark);
        mBase.position.set(mx, L.deckTopY + 0.12 * S, mz);
        mBase.rotation.y = -ang + Math.PI * 0.5;
        padBaseGroup.add(mBase);

        const mLens = makeMesh(`pad_guide_light_${i + 1}`, markerLensGeo, matGlow, false);
        mLens.position.set(mx, L.deckTopY + 0.25 * S, mz);
        mLens.rotation.y = -ang + Math.PI * 0.5;
        padBaseGroup.add(mLens);
    }
    markerBaseGeo.dispose();
    markerLensGeo.dispose();

    const curbGeo = makeRoundedBox(2.4 * S, 0.56 * S, 0.62 * S, 0.08 * S, 1, 2.4);
    for (const [ci, cx, cz, ry] of [
        [1, L.apronW * 0.45, L.apronD * 0.45, -Math.PI * 0.25],
        [2, -L.apronW * 0.45, L.apronD * 0.45, Math.PI * 0.25],
        [3, L.apronW * 0.45, -L.apronD * 0.45, Math.PI * 0.25],
        [4, -L.apronW * 0.45, -L.apronD * 0.45, -Math.PI * 0.25]
    ]) {
        const curb = makeMesh(`pad_corner_curb_${ci}`, curbGeo, matHazard);
        curb.position.set(cx, L.deckTopY + 0.24 * S, cz);
        curb.rotation.y = ry;
        padBaseGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 3. Front (+Z) Vehicle Access Ramp & Crew Entry Vestibule ----
    const rampPts = [
        [0, 0],
        [3.6 * S, 0],
        [3.6 * S, 0.28 * S],
        [0, L.deckTopY - 0.02 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 5.2 * S, 0.06 * S, { axis: 'x', bevelSegments: 2 }));
    const accessRamp = markNamedPart(makeMesh('pad_front_access_ramp', rampGeo, matConcrete));
    accessRamp.position.set(L.padCenterX, 0, L.apronD * 0.5 - 0.12 * S);
    padBaseGroup.add(accessRamp);
    rampGeo.dispose();

    const rampCurbGeo = makeRoundedBox(0.38 * S, 0.42 * S, 3.6 * S, 0.05 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rCurb = makeMesh(`pad_ramp_curb_${sx > 0 ? 'l' : 'r'}`, rampCurbGeo, matHazard);
        rCurb.position.set(L.padCenterX + sx * 2.52 * S, L.deckTopY * 0.52, L.apronD * 0.5 + 1.55 * S);
        rCurb.rotation.x = Math.atan2(L.deckTopY - 0.28 * S, 3.6 * S);
        padBaseGroup.add(rCurb);
    }
    rampCurbGeo.dispose();

    const vestibuleGeo = makeRecessedPanel(3.4 * S, 2.1 * S, 0.85 * S, 0.30 * S, 0.46 * S, 0.06 * S);
    const entryVestibule = markNamedPart(makeMesh('pad_crew_vestibule', vestibuleGeo, matDark));
    entryVestibule.position.set(-4.6 * S, L.plinthH + 0.35 * S, L.apronD * 0.5 + 0.12 * S);
    padBaseGroup.add(entryVestibule);
    vestibuleGeo.dispose();

    const vestibuleRoof = makeMesh('pad_vestibule_canopy', makeRoundedBox(3.8 * S, 0.34 * S, 1.35 * S, 0.06 * S, 1, 2.4), matHull);
    vestibuleRoof.position.set(-4.6 * S, L.plinthH + 1.52 * S, L.apronD * 0.5 + 0.32 * S);
    padBaseGroup.add(vestibuleRoof);

    mountSurfaceDecal('pad_bay_plaque', apron, matPlaque, [3.4 * S, 1.05 * S], {
        face: '+z', offsetUV: [-4.6 * S, 0.18 * S], surfaceOffset: 0.018 * S, parent: padBaseGroup
    });

    // ---- 4. Rear (-Z) Jet Blast Deflector Vanes ----
    const vanePts = [
        [0, 0],
        [1.9 * S, 0],
        [0.45 * S, 2.8 * S],
        [0, 2.8 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 2.5 * S, 0.06 * S, { axis: 'x', bevelSegments: 2 }));
    for (let vi = 0; vi < 3; vi++) {
        const vx = (-1.8 + vi * 2.8) * S;
        const vz = -L.apronD * 0.42;
        const vane = makeMesh(`pad_blast_deflector_${vi + 1}`, vaneGeo, matMetal);
        vane.position.set(vx, L.deckTopY - 0.04 * S, vz);
        padBaseGroup.add(vane);
        makeStrutBetween(
            `pad_deflector_strut_${vi + 1}`,
            [vx, L.deckTopY + 0.15 * S, vz - 0.85 * S],
            [vx, L.deckTopY + 1.95 * S, vz + 0.25 * S],
            0.14 * S, matDark, { embed: 0.06 * S, radialSeg: 8, parent: padBaseGroup }
        );
    }
    vaneGeo.dispose();

    // ---- 5. Monumental Flight Control & Launch Gantry Tower (-X, -Z) ----
    const tBase = markNamedPart(makeMesh(
        'tower_base_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerBaseW, L.towerBaseH, L.towerBaseW, 0.16 * S, 2, L.sm, 0.92)),
        matHull
    ));
    tBase.position.set(L.towerX, L.deckTopY + L.towerBaseH * 0.5 - 0.04 * S, L.towerZ);
    towerGroup.add(tBase);

    const shaftStartY = L.deckTopY + L.towerBaseH - 0.08 * S;
    const shaftCore = markNamedPart(makeMesh(
        'tower_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.14 * S, 2, L.sm, 0.72)),
        matHull
    ));
    shaftCore.position.set(L.towerX, shaftStartY + L.towerH * 0.5, L.towerZ);
    towerGroup.add(shaftCore);

    // 4 Corner Steel Truss Columns & Diagonal Cross-Bracing
    const colOffsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [ci, [sx, sz]] of colOffsets.entries()) {
        const botX = L.towerX + sx * (L.towerW * 0.54);
        const botZ = L.towerZ + sz * (L.towerW * 0.54);
        const topX = L.towerX + sx * (L.towerW * 0.40);
        const topZ = L.towerZ + sz * (L.towerW * 0.40);
        makeStrutBetween(
            `tower_truss_col_${ci + 1}`,
            [botX, shaftStartY, botZ],
            [topX, shaftStartY + L.towerH, topZ],
            [0.24 * S, 0.19 * S], matMetal, { embed: 0.08 * S, radialSeg: 8, parent: towerGroup }
        );
    }

    const tierCount = 4;
    const collarGeo = makeRoundedBox(1, 0.38 * S, 1, 0.06 * S, 1, 2.4);
    for (let ti = 1; ti <= tierCount; ti++) {
        const frac = ti / (tierCount + 1);
        const ty = shaftStartY + L.towerH * frac;
        const tw = L.towerW * (1 - 0.28 * frac) + 0.52 * S;
        const collar = makeMesh(`tower_deck_collar_${ti}`, collarGeo, ti === tierCount ? matHazard : matDark);
        collar.scale.set(tw, 1, tw);
        collar.position.set(L.towerX, ty, L.towerZ);
        towerGroup.add(collar);
    }
    collarGeo.dispose();

    // Diagonal Face Cross-Bracing Struts on Front (+Z) and Right (+X) Faces
    for (let bi = 0; bi < 3; bi++) {
        const f0 = (bi + 0.1) / 3.2;
        const f1 = (bi + 1.0) / 3.2;
        const y0 = shaftStartY + L.towerH * f0;
        const y1 = shaftStartY + L.towerH * f1;
        const hw0 = L.towerW * (0.54 - 0.14 * f0);
        const hw1 = L.towerW * (0.54 - 0.14 * f1);
        makeStrutBetween(
            `tower_brace_front_${bi + 1}`,
            [L.towerX - hw0, y0, L.towerZ + hw0],
            [L.towerX + hw1, y1, L.towerZ + hw1],
            0.11 * S, matDark, { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
        );
        makeStrutBetween(
            `tower_brace_side_${bi + 1}`,
            [L.towerX + hw0, y0, L.towerZ - hw0],
            [L.towerX + hw1, y1, L.towerZ + hw1],
            0.11 * S, matDark, { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
        );
    }

    // Observation Control Bridge (Cantilevered slightly toward Pad +X/+Z)
    const bridgeBaseY = shaftStartY + L.towerH - 0.10 * S;
    const bridgeX = L.towerX + 0.35 * S;
    const bridgeZ = L.towerZ + 0.35 * S;

    const bridgeFloor = markNamedPart(makeMesh(
        'tower_bridge_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.72 * S, L.bridgeD, 0.12 * S, 2, L.sm, 1.08)),
        matDark
    ));
    bridgeFloor.position.set(bridgeX, bridgeBaseY + 0.36 * S, bridgeZ);
    towerGroup.add(bridgeFloor);

    const bridgeCore = makeMesh(
        'tower_bridge_core',
        makeRoundedBox(L.bridgeW * 0.62, L.bridgeH * 0.56, L.bridgeD * 0.62, 0.10 * S, 1, 2.4),
        matDark
    );
    bridgeCore.position.set(bridgeX, bridgeBaseY + 0.72 * S + L.bridgeH * 0.28, bridgeZ);
    towerGroup.add(bridgeCore);

    const bridgeConsoleGlow = makeMesh(
        'tower_bridge_console_glow',
        makeRoundedBox(L.bridgeW * 0.70, 0.36 * S, L.bridgeD * 0.70, 0.06 * S, 1, 2.4),
        matGlow, false
    );
    bridgeConsoleGlow.position.set(bridgeX, bridgeBaseY + 1.15 * S, bridgeZ);
    towerGroup.add(bridgeConsoleGlow);

    const bridgeGlass = markNamedPart(makeMesh(
        'tower_observation_glass',
        makeRoundedBox(L.bridgeW * 0.94, L.bridgeH * 0.56, L.bridgeD * 0.94, 0.12 * S, 2, 2.4, 1.08),
        matGlass, false
    ));
    bridgeGlass.position.set(bridgeX, bridgeBaseY + 0.72 * S + L.bridgeH * 0.28, bridgeZ);
    towerGroup.add(bridgeGlass);

    const bridgeRoof = markNamedPart(makeMesh(
        'tower_bridge_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.48 * S, 0.68 * S, L.bridgeD + 0.48 * S, 0.14 * S, 2, L.sm, 0.90)),
        matHull
    ));
    bridgeRoof.position.set(bridgeX, bridgeBaseY + L.bridgeH - 0.34 * S, bridgeZ);
    towerGroup.add(bridgeRoof);

    // Communications Mast, Helical Conduit, Radar Dish & Summit Aviation Beacon
    const spireBaseY = bridgeBaseY + L.bridgeH - 0.06 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.45, 0],
        [L.rMast * 1.25, L.spireH * 0.18],
        [L.rMast * 0.85, L.spireH * 0.55],
        [L.rMast * 0.45, L.spireH * 0.92],
        [L.rMast * 0.28, L.spireH],
        [0, L.spireH]
    ], 14);
    const commsMast = markNamedPart(makeMesh('tower_comms_mast', mastGeo, matMetal));
    commsMast.position.set(bridgeX, spireBaseY, bridgeZ);
    towerGroup.add(commsMast);
    mastGeo.dispose();

    const helixGeo = wrapRibbonOnSurface(
        (y, t) => L.rMast * (1.35 - 0.85 * t) + 0.06 * S,
        spireBaseY + 0.4 * S,
        spireBaseY + L.spireH * 0.82,
        { turns: 2.0, samples: 28, thickness: 0.08 * S, width: 0.16 * S, embed: 0.02 * S }
    );
    const mastHelix = makeMesh('tower_comms_helix', helixGeo, matHazard);
    mastHelix.position.set(bridgeX, 0, bridgeZ);
    towerGroup.add(mastHelix);
    helixGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.35, 0.04 * S],
        [L.rDish * 0.78, 0.22 * S],
        [L.rDish, 0.48 * S],
        [L.rDish * 0.94, 0.54 * S],
        [L.rDish * 0.68, 0.30 * S],
        [L.rDish * 0.25, 0.14 * S],
        [0, 0.10 * S]
    ], 16);
    const radarDish = markNamedPart(makeMesh('tower_radar_dish', dishGeo, matHull));
    radarDish.position.set(bridgeX + 1.35 * S, spireBaseY + L.spireH * 0.36, bridgeZ + 1.15 * S);
    radarDish.rotation.set(0.65, -0.55, -0.45);
    towerGroup.add(radarDish);
    dishGeo.dispose();

    makeStrutBetween(
        'tower_radar_mount_arm',
        [bridgeX + 0.15 * S, spireBaseY + L.spireH * 0.28, bridgeZ + 0.15 * S],
        [bridgeX + 1.28 * S, spireBaseY + L.spireH * 0.36, bridgeZ + 1.08 * S],
        0.15 * S, matDark, { embed: 0.06 * S, radialSeg: 8, parent: towerGroup }
    );

    const summitBeacon = markNamedPart(makeMesh(
        'tower_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 12, 8),
        matBeaconRed, false
    ));
    summitBeacon.position.set(bridgeX, spireBaseY + L.spireH + L.rBeacon * 0.85, bridgeZ);
    towerGroup.add(summitBeacon);

    // ---- 6. Conditional Structure Knob: Umbilical Refueling Service Gantry ----
    if (hasServiceGantry) {
        const gantryY = shaftStartY + L.towerH * 0.56;
        const armLen = 6.8 * S;
        const armEndX = L.towerX + armLen * 0.78;
        const armEndZ = L.towerZ + armLen * 0.62;
        const armYaw = Math.atan2(armEndX - L.towerX, armEndZ - L.towerZ);

        const gantryBoom = markNamedPart(makeMesh(
            'gantry_service_boom',
            bakeConvexEdgeHighlight(makeRoundedBox(1.45 * S, 0.72 * S, armLen, 0.10 * S, 2, 2.4)),
            matHazard
        ));
        gantryBoom.position.set((L.towerX + armEndX) * 0.5, gantryY, (L.towerZ + armEndZ) * 0.5);
        gantryBoom.rotation.y = armYaw;
        towerGroup.add(gantryBoom);

        const gantryWalkway = makeMesh(
            'gantry_walkway_deck',
            makeRoundedBox(1.75 * S, 0.22 * S, armLen * 0.94, 0.04 * S, 1, 2.4),
            matDark
        );
        gantryWalkway.position.set((L.towerX + armEndX) * 0.5, gantryY + 0.44 * S, (L.towerZ + armEndZ) * 0.5);
        gantryWalkway.rotation.y = armYaw;
        towerGroup.add(gantryWalkway);

        const railGeo = makeRoundedBox(0.12 * S, 0.62 * S, armLen * 0.90, 0.03 * S, 1, 2.4);
        const perpX = Math.cos(armYaw);
        const perpZ = -Math.sin(armYaw);
        for (const sr of [-1, 1]) {
            const rail = makeMesh(`gantry_safety_rail_${sr > 0 ? 'l' : 'r'}`, railGeo, matMetal);
            rail.position.set(
                (L.towerX + armEndX) * 0.5 + perpX * sr * 0.78 * S,
                gantryY + 0.84 * S,
                (L.towerZ + armEndZ) * 0.5 + perpZ * sr * 0.78 * S
            );
            rail.rotation.y = armYaw;
            towerGroup.add(rail);
        }
        railGeo.dispose();

        makeStrutBetween(
            'gantry_support_strut_a',
            [L.towerX + 0.9 * S, gantryY - 3.6 * S, L.towerZ + 0.7 * S],
            [L.towerX + armLen * 0.54, gantryY - 0.18 * S, L.towerZ + armLen * 0.43],
            0.18 * S, matMetal, { embed: 0.08 * S, radialSeg: 8, parent: towerGroup }
        );
        makeStrutBetween(
            'gantry_support_strut_b',
            [L.towerX + 0.5 * S, gantryY + 3.2 * S, L.towerZ + 0.4 * S],
            [armEndX - 0.5 * S, gantryY + 0.22 * S, armEndZ - 0.4 * S],
            0.14 * S, matMetal, { embed: 0.08 * S, radialSeg: 8, parent: towerGroup }
        );

        const umbilicalHead = makeMesh(
            'gantry_umbilical_head',
            makeRoundedBox(1.15 * S, 1.05 * S, 1.15 * S, 0.12 * S, 1, 2.4),
            matDark
        );
        umbilicalHead.position.set(armEndX, gantryY - 0.35 * S, armEndZ);
        umbilicalHead.rotation.y = armYaw;
        towerGroup.add(umbilicalHead);

        const hoseGeo = makeTaperedTube([
            [L.towerX + 1.2 * S, gantryY - 0.6 * S, L.towerZ + 1.0 * S],
            [(L.towerX + armEndX) * 0.5, gantryY - 1.75 * S, (L.towerZ + armEndZ) * 0.5],
            [armEndX, gantryY - 0.72 * S, armEndZ]
        ], 0.16 * S, 16, 8);
        towerGroup.add(makeMesh('gantry_cryo_hose', hoseGeo, matDark));
        hoseGeo.dispose();
    }

    // ---- 7. Asymmetric Cryo-Propellant Tank Farm (+X, -Z) ----
    const tankBund = markNamedPart(makeMesh(
        'cryo_tank_bund',
        bakeConvexEdgeHighlight(makeRoundedBox(5.8 * S, 0.72 * S, 3.8 * S, 0.10 * S, 2, 2.4)),
        matConcrete
    ));
    tankBund.position.set(L.tankFarmX, L.deckTopY + 0.32 * S, L.tankFarmZ);
    tankFarmGroup.add(tankBund);

    const tankGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 0.86, 0],
        [L.rTank, 0.45 * S],
        [L.rTank, L.tankH - 0.95 * S],
        [L.rTank * 0.88, L.tankH - 0.42 * S],
        [L.rTank * 0.52, L.tankH - 0.10 * S],
        [0, L.tankH]
    ], 16);
    const bandGeo = new THREE.CylinderGeometry(L.rTank * 1.04, L.rTank * 1.04, 0.28 * S, 16);

    for (const [ti, ox] of [[-1.55 * S], [1.55 * S]].entries()) {
        const tx = L.tankFarmX + ox[0];
        const tz = L.tankFarmZ;
        const tank = markNamedPart(makeMesh(`cryo_propellant_tank_${ti + 1}`, tankGeo, matHull));
        tank.position.set(tx, L.deckTopY + 0.64 * S, tz);
        tankFarmGroup.add(tank);

        for (const [bi, by] of [1.85 * S, 4.45 * S].entries()) {
            const band = makeMesh(`cryo_tank_band_${ti + 1}_${bi + 1}`, bandGeo, ti === 0 ? matHazard : matMetal);
            band.position.set(tx, L.deckTopY + 0.64 * S + by, tz);
            tankFarmGroup.add(band);
        }
    }
    tankGeo.dispose();
    bandGeo.dispose();

    const manifoldGeo = makeTaperedTube([
        [L.tankFarmX - 1.55 * S, L.deckTopY + L.tankH + 0.60 * S, L.tankFarmZ],
        [L.tankFarmX, L.deckTopY + L.tankH + 1.15 * S, L.tankFarmZ],
        [L.tankFarmX + 1.55 * S, L.deckTopY + L.tankH + 0.60 * S, L.tankFarmZ]
    ], 0.20 * S, 14, 8);
    tankFarmGroup.add(makeMesh('cryo_overhead_manifold', manifoldGeo, matMetal));
    manifoldGeo.dispose();

    const feedPipeGeo = makeTaperedTube([
        [L.tankFarmX - 1.55 * S, L.deckTopY + 1.55 * S, L.tankFarmZ + L.rTank * 0.9],
        [L.tankFarmX - 2.65 * S, L.deckTopY + 0.95 * S, L.tankFarmZ + 2.2 * S],
        [L.padCenterX + L.rPad * 0.72, L.deckTopY + 0.35 * S, L.padCenterZ - L.rPad * 0.45]
    ], 0.18 * S, 14, 8);
    tankFarmGroup.add(makeMesh('cryo_pad_feed_pipe', feedPipeGeo, matMetal));
    feedPipeGeo.dispose();

    // ---- 8. Conditional Structure Knob: Perimeter Floodlight Pylons ----
    if (hasFloodlights) {
        const pylonGeo = makeRoundedBox(0.54 * S, 5.2 * S, 0.54 * S, 0.08 * S, 1, 2.4, 0.68);
        const headGeo = makeRoundedBox(1.25 * S, 0.68 * S, 0.64 * S, 0.08 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(1.02 * S, 0.42 * S, 0.14 * S, 0.03 * S, 1, 2.4);

        const floodSpots = [
            [-0.86, 0.86, Math.PI * 0.25],
            [0.86, 0.86, -Math.PI * 0.25],
            [0.86, -0.86, -Math.PI * 0.75],
            [-0.86, -0.18, Math.PI * 0.5]
        ];
        for (const [fi, [fx, fz, fyaw]] of floodSpots.entries()) {
            const pylon = makeMesh(`pad_floodlight_pylon_${fi + 1}`, pylonGeo, matDark);
            placeOnPlinth(pylon, plinth, { xRatio: fx, zRatio: fz, margin: 0.48 * S, embed: 0.06 * S });
            animGroup.add(pylon);

            const headY = pylon.position.y + 2.65 * S;
            const head = makeMesh(`pad_floodlight_head_${fi + 1}`, headGeo, matMetal);
            head.position.set(pylon.position.x, headY, pylon.position.z);
            head.rotation.set(0.32, fyaw, 0);
            animGroup.add(head);

            const lens = makeMesh(`pad_floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(
                pylon.position.x + Math.sin(fyaw) * 0.30 * S,
                headY - 0.08 * S,
                pylon.position.z + Math.cos(fyaw) * 0.30 * S
            );
            lens.rotation.set(0.32, fyaw, 0);
            animGroup.add(lens);
        }
        pylonGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.padCenterX, 0, L.apronD * 0.5 + 3.6 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [bridgeX, spireBaseY + L.spireH + L.rBeacon * 1.45, bridgeZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pad_center', animGroup, [L.padCenterX, deckSurfaceY + 0.02 * S, L.padCenterZ], [0, 0, 0], { accepts: ['vfx_thruster', 'prop_small'] });
    addSocket('fuel_port_1', animGroup, [L.tankFarmX, L.deckTopY + 1.2 * S, L.tankFarmZ + 2.1 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(padBaseGroup, { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tankFarmGroup, { name: 'col_cryo_tank_farm', type: 'box', parentNode: animGroup, layer: 'architecture' });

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