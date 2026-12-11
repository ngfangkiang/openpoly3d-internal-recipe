// Asset: starport_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Height: ~26.5m hero starport pad with control tower, blast deflectors, cryo silos & gantry arm

export const meta = {
    id: 'starport_landing_pad',
    name: 'Starport Landing Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'landing_zone', 'night_beacon'],
    sceneTags: ['starport', 'landing_pad', 'launchpad', 'spaceport', 'sci_fi', 'landmark', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'frontier_slate', 'titan_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasGantryArm: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Bay 07', values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.0, hasGantryArm: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Auxiliary Pad', values: { colorway: 'frontier_slate', accentColor: '', spireRatio: 0.9, hasGantryArm: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Heavy Cruiser Starport', values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.15, hasGantryArm: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Approach Beacon', values: { colorway: 'frontier_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasGantryArm: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Frontier Pad', values: { colorway: 'titan_amber', accentColor: '#FF9E2C', spireRatio: 1.0, hasGantryArm: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_shuttle_craft', 'cryo_fuel_tanker_rover', 'starport_cargo_crane', 'spaceport_comm_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'frontier_slate', 'titan_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasGantryArm = options.hasGantryArm !== undefined ? Boolean(options.hasGantryArm) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasGantryArm, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { concrete: '#6E7784', deck: '#303742', hull: '#E6ECF2', steel: '#9CA8B8', trim: '#E5922A', glass: '#7BC8E8', glow: '#00E5FF' },
        frontier_slate: { concrete: '#545D6B', deck: '#242A33', hull: '#465060', steel: '#8B97A8', trim: '#D4A24C', glass: '#68B4DC', glow: '#00E5FF' },
        titan_amber: { concrete: '#645D57', deck: '#2C2A2E', hull: '#C9B8A3', steel: '#7D848F', trim: '#D96B27', glass: '#85C4D8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 21.6 * S, apronH: 0.56 * S, apronD: 21.6 * S,
        padW: 19.6 * S, baseH: 1.55 * S, padD: 19.6 * S,
        deckW: 15.2 * S, deckH: 1.15 * S, deckD: 15.2 * S,
        deckTopY: 2.68 * S,
        towerX: -6.7 * S, towerZ: -5.8 * S,
        towerW: 4.1 * S, towerD: 4.1 * S,
        towerH: 14.8 * S * spireRatio,
        podW: 5.8 * S, podH: 3.1 * S, podD: 5.2 * S,
        spireH: 6.2 * S * spireRatio,
        siloX: 6.8 * S, siloZ: -6.2 * S, rSilo: 1.48 * S, siloH: 6.8 * S,
        blastZ: -7.9 * S,
        hasGantryArm, hasFloodlights
    });

    const matConcrete = makeMat('mat_sp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_sp_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.74, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_sp_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_sp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_sp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.45
    });
    const matGlass = makeMat('mat_sp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_sp_win_glow', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.16, metalness: 0.06,
        emissive: '#FFD08A', emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: '#FFD08A', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFD08A', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_concrete) matByName.mat_sp_concrete.color.set(p.concrete);
        if (matByName.mat_sp_deck) matByName.mat_sp_deck.color.set(p.deck);
        if (matByName.mat_sp_hull) matByName.mat_sp_hull.color.set(p.hull);
        if (matByName.mat_sp_steel) matByName.mat_sp_steel.color.set(p.steel);
        if (matByName.mat_sp_trim) matByName.mat_sp_trim.color.set(p.trim);
        if (matByName.mat_sp_glass) matByName.mat_sp_glass.color.set(p.glass);
        if (matByName.mat_sp_glow) {
            matByName.mat_sp_glow.color.set(g);
            setDayEmissive(matByName.mat_sp_glow, g, 0.35);
            setNightEmissive(matByName.mat_sp_glow, g, 1.65);
        }
        if (matByName.mat_sp_win_glow) {
            setDayEmissive(matByName.mat_sp_win_glow, '#FFD08A', 0.18);
            setNightEmissive(matByName.mat_sp_win_glow, '#FFD08A', 1.35);
        }
    });

    const apron = markNamedPart(makeMesh('pad_foundation_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.22 * S, 2, 2.5), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('pad_main_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.baseH, L.padD, 0.28 * S, 2, 2.5, 0.96)), matConcrete));
    plinth.position.set(0, L.apronH + L.baseH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.apronH + L.baseH - 0.04 * S;

    const deck = markNamedPart(makeMesh('pad_landing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.32 * S, 2, 2.5, 0.94)), matDeck));
    deck.position.set(0.35 * S, plinthTopY + L.deckH * 0.5 - 0.04 * S, 0.55 * S);
    animGroup.add(deck);
    const actualDeckTopY = plinthTopY + L.deckH - 0.04 * S;

    const ringGeo = makeLatheProfile([
        [0, 0], [5.85 * S, 0], [6.15 * S, 0.09 * S], [5.95 * S, 0.22 * S], [5.25 * S, 0.22 * S], [5.15 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const blastRing = markNamedPart(makeMesh('pad_blast_ring', ringGeo, matSteel));
    blastRing.position.set(0.35 * S, actualDeckTopY - 0.02 * S, 0.55 * S);
    animGroup.add(blastRing);
    ringGeo.dispose();

    const heatPlateGeo = makeLatheProfile([
        [0, 0], [5.12 * S, 0], [5.04 * S, 0.15 * S], [0, 0.15 * S]
    ], 16);
    const heatPlate = markNamedPart(makeMesh('pad_heat_shield_plate', heatPlateGeo, matDeck));
    heatPlate.position.set(0.35 * S, actualDeckTopY - 0.01 * S, 0.55 * S);
    animGroup.add(heatPlate);
    heatPlateGeo.dispose();

    const matPadDecal = makeCanvasDecal('mat_sp_pad_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#262C36';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6ECF2';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([34, 22]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('07', cx, cy - 18, w * 0.56);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STARPORT BAY', cx, cy + 78, w * 0.62);
    }, {
        size: 512, clipCircle: true, roughness: 0.72, metalness: 0.04,
        dayEmissive: pal.trim, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32
    });
    mountSurfaceDecal('pad_landing_emblem', heatPlate, matPadDecal, [9.1 * S, 9.1 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.024 * S, parent: animGroup
    });

    const rampW = 4.6 * S;
    for (let si = 0; si < 3; si++) {
        const sh = (plinthTopY / 3) * (si + 1);
        const sd = (3 - si) * 0.95 * S;
        const stepMesh = makeMesh(`pad_entry_step_${si + 1}`, makeRoundedBox(rampW - si * 0.14 * S, sh, sd, 0.08 * S, 1, 2.5), matConcrete);
        stepMesh.position.set(0.35 * S, sh * 0.5, L.padD * 0.5 + sd * 0.5 - 0.18 * S);
        animGroup.add(stepMesh);
    }
    const curbGeo = makeRoundedBox(0.38 * S, 0.72 * S, 2.85 * S, 0.07 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pad_ramp_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matTrim);
        curb.position.set(0.35 * S + sx * (rampW * 0.5 + 0.16 * S), 0.36 * S, L.padD * 0.5 + 1.25 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const airlockPanel = markNamedPart(makeMesh('pad_entry_airlock', makeRecessedPanel(3.2 * S, 1.38 * S, 0.62 * S, 0.28 * S, 0.38 * S, 0.06 * S), matSteel));
    airlockPanel.position.set(0.35 * S, plinthTopY + 0.62 * S, 0.55 * S + L.deckD * 0.5 + 0.04 * S);
    animGroup.add(airlockPanel);

    const matPlaque = makeCanvasDecal('mat_sp_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD-07 ORBITAL', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(64, h * 0.74, w - 128, 16);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('pad_entry_plaque', plinth, matPlaque, [3.4 * S, 0.92 * S], {
        face: '+z', offsetUV: [-4.6 * S, 0.06 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const strobeHousingGeo = makeRoundedBox(0.62 * S, 0.24 * S, 0.62 * S, 0.06 * S, 1, 2.5);
    const strobeLensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    for (let li = 0; li < 8; li++) {
        const ang = (li / 8) * Math.PI * 2 + Math.PI / 8;
        const lx = 0.35 * S + Math.cos(ang) * 6.85 * S;
        const lz = 0.55 * S + Math.sin(ang) * 6.85 * S;
        const housing = makeMesh(`pad_strobe_housing_${li + 1}`, strobeHousingGeo, matSteel);
        housing.position.set(lx, actualDeckTopY + 0.10 * S, lz);
        animGroup.add(housing);
        const lens = makeMesh(`pad_strobe_lens_${li + 1}`, strobeLensGeo, matGlow, false);
        lens.position.set(lx, actualDeckTopY + 0.24 * S, lz);
        animGroup.add(lens);
    }
    strobeHousingGeo.dispose();
    strobeLensGeo.dispose();

    const blastBase = markNamedPart(makeMesh('pad_blast_deflector_base', makeRoundedBox(8.6 * S, 1.35 * S, 2.2 * S, 0.16 * S, 1, 2.5), matConcrete));
    blastBase.position.set(0.35 * S, plinthTopY + 0.62 * S, L.blastZ);
    animGroup.add(blastBase);

    const blastShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.55 * S, 3.6 * S, 0.44 * S, 0.09 * S, 1, 2.5, 0.88));
    let blastShieldMid = null;
    for (let bi = -1; bi <= 1; bi++) {
        const bx = 0.35 * S + bi * 2.75 * S;
        const shield = makeMesh(`pad_blast_vane_${bi + 2}`, blastShieldGeo, bi === 0 ? matTrim : matSteel);
        shield.position.set(bx, plinthTopY + 2.65 * S, L.blastZ - 0.15 * S);
        shield.rotation.x = -0.42;
        animGroup.add(shield);
        if (bi === 0) blastShieldMid = shield;
        for (const sx of [-0.65, 0.65]) {
            const pA = [bx + sx * S, plinthTopY + 1.05 * S, L.blastZ - 0.88 * S];
            const pB = [bx + sx * S, plinthTopY + 3.55 * S, L.blastZ - 0.58 * S];
            animGroup.add(makeStrutBetween(`pad_blast_strut_${bi + 2}_${sx > 0 ? 'l' : 'r'}`, pA, pB, 0.14 * S, matSteel, { embed: 0.06 * S, radialSeg: 8 }));
        }
    }
    blastShieldGeo.dispose();

    const towerBase = markNamedPart(makeMesh('tower_sub_plinth', makeRoundedBox(L.towerW + 1.15 * S, 2.1 * S, L.towerD + 1.15 * S, 0.22 * S, 2, 2.5, 0.94), matSteel));
    towerBase.position.set(L.towerX, plinthTopY + 1.02 * S, L.towerZ);
    animGroup.add(towerBase);
    const towerBaseTopY = plinthTopY + 2.02 * S;

    const towerShaft = markNamedPart(makeMesh('tower_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.24 * S, 2, 2.55, 0.78)), matHull));
    towerShaft.position.set(L.towerX, towerBaseTopY + L.towerH * 0.5 - 0.05 * S, L.towerZ);
    animGroup.add(towerShaft);
    const towerTopY = towerBaseTopY + L.towerH - 0.05 * S;

    const elevCore = markNamedPart(makeMesh('tower_elevator_spine', makeRoundedBox(1.45 * S, L.towerH * 0.94, 1.05 * S, 0.14 * S, 1, 2.5), matSteel));
    elevCore.position.set(L.towerX, towerBaseTopY + L.towerH * 0.47, L.towerZ - L.towerD * 0.46);
    animGroup.add(elevCore);

    const bandGeo = makeRoundedBox(1, 0.42 * S, 1, 0.08 * S, 1, 2.5);
    for (let bi = 1; bi <= 3; bi++) {
        const t = bi / 4;
        const bw = L.towerW * (1 - 0.22 * t) + 0.34 * S;
        const bd = L.towerD * (1 - 0.22 * t) + 0.34 * S;
        const band = makeMesh(`tower_collar_band_${bi}`, bandGeo, bi === 2 ? matTrim : matSteel);
        band.scale.set(bw, 1, bd);
        band.position.set(L.towerX, towerBaseTopY + L.towerH * t, L.towerZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.42 * S, L.towerH * 0.92, 0.42 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`tower_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
            rib.position.set(L.towerX + sx * (L.towerW * 0.44), towerBaseTopY + L.towerH * 0.46, L.towerZ + sz * (L.towerD * 0.44));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const podDeck = markNamedPart(makeMesh('tower_control_pod_base', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, 0.95 * S, L.podD, 0.22 * S, 2, 2.5, 1.08)), matHull));
    podDeck.position.set(L.towerX + 0.45 * S, towerTopY + 0.42 * S, L.towerZ + 0.35 * S);
    animGroup.add(podDeck);

    const podGlass = markNamedPart(makeMesh('tower_control_pod_glass', makeRoundedBox(L.podW * 0.92, L.podH * 0.56, L.podD * 0.92, 0.20 * S, 2, 2.5, 1.06), matGlass, false));
    podGlass.position.set(L.towerX + 0.45 * S, towerTopY + 0.90 * S + L.podH * 0.28, L.towerZ + 0.35 * S);
    animGroup.add(podGlass);

    const podCore = makeMesh('tower_control_console_glow', makeRoundedBox(L.podW * 0.56, L.podH * 0.34, L.podD * 0.56, 0.14 * S, 1, 2.5), matWinGlow, false);
    podCore.position.set(L.towerX + 0.45 * S, towerTopY + 0.92 * S + L.podH * 0.22, L.towerZ + 0.35 * S);
    animGroup.add(podCore);

    const podRoof = markNamedPart(makeMesh('tower_control_pod_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 1.06, 0.72 * S, L.podD * 1.06, 0.20 * S, 2, 2.5, 0.90)), matHull));
    podRoof.position.set(L.towerX + 0.45 * S, towerTopY + 0.88 * S + L.podH * 0.56 + 0.32 * S, L.towerZ + 0.35 * S);
    animGroup.add(podRoof);
    const podRoofTopY = podRoof.position.y + 0.36 * S;

    const mullionGeo = makeRoundedBox(0.24 * S, L.podH * 0.62, 0.24 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mullion = makeMesh(`tower_pod_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matSteel);
            mullion.position.set(L.towerX + 0.45 * S + sx * (L.podW * 0.44), podGlass.position.y, L.towerZ + 0.35 * S + sz * (L.podD * 0.44));
            animGroup.add(mullion);
        }
    }
    mullionGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0], [0.82 * S, 0], [0.68 * S, 0.55 * S], [0.42 * S, L.spireH * 0.42],
        [0.24 * S, L.spireH * 0.78], [0.12 * S, L.spireH], [0, L.spireH]
    ], 14);
    const spireCore = markNamedPart(makeMesh('tower_comm_spire', spireGeo, matSteel));
    spireCore.position.set(L.towerX + 0.45 * S, podRoofTopY - 0.06 * S, L.towerZ + 0.35 * S);
    animGroup.add(spireCore);
    spireGeo.dispose();

    const spireRibbonGeo = wrapRibbonOnSurface((y, t) => (0.52 * S) * (1 - 0.55 * t) + 0.14 * S, podRoofTopY + 0.45 * S, podRoofTopY + L.spireH * 0.72, {
        turns: 2.0, samples: 26, thickness: 0.10 * S, width: 0.22 * S, embed: 0.02 * S
    });
    const spireRibbon = markNamedPart(makeMesh('tower_spire_coil', spireRibbonGeo, matTrim));
    spireRibbon.position.set(L.towerX + 0.45 * S, 0, L.towerZ + 0.35 * S);
    animGroup.add(spireRibbon);
    spireRibbonGeo.dispose();

    const rBeacon = 0.34 * S;
    const aviationBeacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matGlow, false));
    aviationBeacon.position.set(L.towerX + 0.45 * S, podRoofTopY + L.spireH + rBeacon * 0.65, L.towerZ + 0.35 * S);
    animGroup.add(aviationBeacon);

    const dishMast = makeMesh('tower_radar_mast', makeRoundedBox(0.36 * S, 1.85 * S, 0.36 * S, 0.06 * S, 1, 2.5), matSteel);
    dishMast.position.set(L.towerX - 1.45 * S, podRoofTopY + 0.88 * S, L.towerZ - 0.95 * S);
    animGroup.add(dishMast);
    const dishGeo = makeLatheProfile([
        [0, 0], [0.35 * S, 0.04 * S], [1.18 * S, 0.36 * S], [1.24 * S, 0.44 * S],
        [1.14 * S, 0.48 * S], [0.32 * S, 0.18 * S], [0, 0.14 * S]
    ], 14);
    const radarDish = markNamedPart(makeMesh('tower_radar_dish', dishGeo, matHull));
    radarDish.position.set(L.towerX - 1.45 * S, podRoofTopY + 1.95 * S, L.towerZ - 0.85 * S);
    radarDish.rotation.set(0.95, 0.35, 0);
    animGroup.add(radarDish);
    dishGeo.dispose();

    const siloPlinth = markNamedPart(makeMesh('fuel_silo_plinth', makeRoundedBox(5.2 * S, 1.15 * S, 4.4 * S, 0.16 * S, 1, 2.5), matConcrete));
    siloPlinth.position.set(L.siloX, plinthTopY + 0.54 * S, L.siloZ);
    animGroup.add(siloPlinth);
    const siloBaseY = plinthTopY + 1.08 * S;

    const siloGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 0.96, 0], [L.rSilo, 0.32 * S], [L.rSilo, L.siloH - 1.1 * S],
        [L.rSilo * 0.86, L.siloH - 0.35 * S], [L.rSilo * 0.44, L.siloH - 0.08 * S], [0, L.siloH]
    ], 16);
    const siloCollarGeo = makeLatheProfile([
        [0, 0], [L.rSilo + 0.14 * S, 0], [L.rSilo + 0.14 * S, 0.28 * S], [0, 0.28 * S]
    ], 16);
    const siloL = markNamedPart(makeMesh('fuel_silo_alpha', siloGeo, matHull));
    siloL.position.set(L.siloX - 1.35 * S, siloBaseY, L.siloZ);
    const siloR = markNamedPart(makeMesh('fuel_silo_beta', siloGeo, matHull));
    siloR.position.set(L.siloX + 1.35 * S, siloBaseY, L.siloZ);
    animGroup.add(siloL, siloR);

    for (const [si, sx] of [[1, -1.35], [2, 1.35]]) {
        for (const hFrac of [0.28, 0.62]) {
            const collar = makeMesh(`fuel_silo_collar_${si}_${hFrac > 0.5 ? 'top' : 'mid'}`, siloCollarGeo, matTrim);
            collar.position.set(L.siloX + sx * S, siloBaseY + L.siloH * hFrac, L.siloZ);
            animGroup.add(collar);
        }
        const pipePts = [
            [L.siloX + sx * S, siloBaseY + 1.15 * S, L.siloZ + L.rSilo - 0.12 * S],
            [L.siloX + sx * S, siloBaseY + 0.85 * S, L.siloZ + L.rSilo + 1.15 * S],
            [L.siloX + sx * S * 0.65, actualDeckTopY - 0.35 * S, L.siloZ + L.rSilo + 2.45 * S],
            [5.8 * S, actualDeckTopY - 0.35 * S, -1.6 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.22 * S, 14, 8);
        animGroup.add(makeMesh(`fuel_manifold_pipe_${si}`, pipeGeo, matSteel));
        pipeGeo.dispose();
    }
    siloGeo.dispose();
    siloCollarGeo.dispose();

    if (L.hasGantryArm) {
        const armY = towerBaseTopY + L.towerH * 0.66;
        const armStartX = L.towerX + L.towerW * 0.42;
        const armEndX = L.towerX + 6.95 * S;
        const armZ = L.towerZ + 2.65 * S;
        const armBeam = markNamedPart(makeMesh('gantry_umbilical_boom', makeRoundedBox(6.8 * S, 0.82 * S, 1.25 * S, 0.12 * S, 1, 2.5), matSteel));
        armBeam.position.set((armStartX + armEndX) * 0.5, armY, armZ);
        animGroup.add(armBeam);

        const armHead = markNamedPart(makeMesh('gantry_docking_coupler', makeRoundedBox(1.35 * S, 1.48 * S, 1.65 * S, 0.14 * S, 1, 2.5), matTrim));
        armHead.position.set(armEndX + 0.35 * S, armY - 0.12 * S, armZ);
        animGroup.add(armHead);

        animGroup.add(makeStrutBetween('gantry_diag_brace_upper', [armStartX, armY + 2.65 * S, armZ], [armEndX - 1.25 * S, armY + 0.32 * S, armZ], 0.18 * S, matSteel, { embed: 0.08 * S, radialSeg: 8 }));
        animGroup.add(makeStrutBetween('gantry_diag_brace_lower', [armStartX, armY - 2.45 * S, armZ], [armEndX - 1.85 * S, armY - 0.32 * S, armZ], 0.18 * S, matSteel, { embed: 0.08 * S, radialSeg: 8 }));
        animGroup.add(makeStrutBetween('gantry_tower_link_l', [L.towerX + 0.4 * S, armY, L.towerZ + L.towerD * 0.42], [armStartX + 0.6 * S, armY, armZ], 0.24 * S, matSteel, { embed: 0.10 * S, radialSeg: 8 }));

        for (const [hi, hzOff] of [[1, -0.35], [2, 0.35]]) {
            const hosePts = [
                [armStartX + 0.45 * S, armY - 0.32 * S, armZ + hzOff * S],
                [(armStartX + armEndX) * 0.5, armY - 1.65 * S, armZ + hzOff * S],
                [armEndX + 0.15 * S, armY - 0.52 * S, armZ + hzOff * S]
            ];
            const hoseGeo = makeTaperedTube(hosePts, 0.13 * S, 12, 8);
            animGroup.add(makeMesh(`gantry_umbilical_hose_${hi}`, hoseGeo, matDeck));
            hoseGeo.dispose();
        }
    }

    if (L.hasFloodlights) {
        const mastGeo = makeRoundedBox(0.54 * S, 4.4 * S, 0.54 * S, 0.08 * S, 1, 2.5, 0.78);
        const hoodGeo = makeRoundedBox(1.18 * S, 0.56 * S, 0.88 * S, 0.08 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.92 * S, 0.28 * S, 0.20 * S, 0.04 * S, 1, 2.5);
        const corners = [
            ['fl', -0.84, 0.84, -0.78],
            ['fr', 0.84, 0.84, 0.78],
            ['bl', -0.86, -0.10, -1.55],
            ['br', 0.86, 0.12, 1.55]
        ];
        for (const [tag, xr, zr, yaw] of corners) {
            const mast = makeMesh(`pad_floodlight_mast_${tag}`, mastGeo, matSteel);
            placeOnPlinth(mast, plinth, { xRatio: xr, zRatio: zr, margin: 0.45 * S, embed: 0.06 * S });
            animGroup.add(mast);
            const hood = makeMesh(`pad_floodlight_hood_${tag}`, hoodGeo, matTrim);
            hood.position.set(mast.position.x, mast.position.y + 2.25 * S, mast.position.z);
            hood.rotation.set(0.32, yaw, 0);
            animGroup.add(hood);
            const lens = makeMesh(`pad_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(mast.position.x - Math.sin(yaw) * 0.36 * S, mast.position.y + 2.12 * S, mast.position.z - Math.cos(yaw) * 0.36 * S);
            lens.rotation.set(0.32, yaw, 0);
            animGroup.add(lens);
        }
        mastGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0.35 * S, plinthTopY, L.padD * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.towerX + 0.45 * S, podRoofTopY + L.spireH + 0.65 * S, L.towerZ + 0.35 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('custom_ship_dock', animGroup, [0.35 * S, actualDeckTopY + 0.16 * S, 0.55 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([apron, plinth, deck], { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerBase, towerShaft, podRoof, spireCore], { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([siloPlinth, siloL, siloR], { name: 'col_fuel_silos', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([blastBase, blastShieldMid], { name: 'col_blast_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}