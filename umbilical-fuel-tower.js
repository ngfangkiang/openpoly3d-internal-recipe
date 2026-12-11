// Asset: umbilical_fuel_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Orbital Launch Umbilical Tower
export const meta = {
    id: 'umbilical_fuel_tower',
    name: 'Orbital Umbilical Fuel Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'fuel_umbilical'],
    sceneTags: ['landmark', 'launchpad', 'umbilical', 'tower', 'space', 'rocket', 'fuel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_red_white', options: ['nasa_red_white', 'orbital_slate_orange', 'arctic_blue_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.02 },
        armCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Pad-39A Red & White', values: { colorway: 'nasa_red_white', accentColor: '', towerHeightRatio: 1.0, armCount: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal Pad', values: { colorway: 'arctic_blue_steel', accentColor: '', towerHeightRatio: 0.90, armCount: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Heavy-Lift Super Tower', values: { colorway: 'nasa_red_white', accentColor: '', towerHeightRatio: 1.12, armCount: 4, hasFloodlights: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Night Countdown Ops', values: { colorway: 'orbital_slate_orange', accentColor: '#00E5FF', towerHeightRatio: 1.04, armCount: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Quad-Arm Slate', values: { colorway: 'orbital_slate_orange', accentColor: '#FF9E2C', towerHeightRatio: 0.96, armCount: 4, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_lift_launch_vehicle', 'mobile_crawler_transporter', 'cryogenic_lox_storage_sphere', 'launchpad_flame_trench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, mountPivotAtLocal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_red_white', 'orbital_slate_orange', 'arctic_blue_steel'], 'nasa_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.90, 1.12, 1.0);
    const armCount = clampInt(options.armCount, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, armCount, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_red_white: {
            truss: '#C93B4B', primary: '#EAEFF5', concrete: '#7A828E',
            dark: '#3A414A', steel: '#B8C4D0', accent: '#FF9E2C', glow: '#FF9E2C'
        },
        orbital_slate_orange: {
            truss: '#3E4B5C', primary: '#D8DEE6', concrete: '#6A717D',
            dark: '#2A3038', steel: '#B2C0CE', accent: '#E86A24', glow: '#00E5FF'
        },
        arctic_blue_steel: {
            truss: '#2F6FD6', primary: '#EEF5FB', concrete: '#7C8794',
            dark: '#343D48', steel: '#C2CEDB', accent: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armCount,
        stepW: 11.0 * S, stepH: 0.48 * S,
        plinthW: 9.8 * S, plinthH: 1.55 * S,
        bunkerW: 7.0 * S, bunkerH: 2.55 * S,
        trussSpan: 4.10 * S,
        trussHalf: 2.05 * S,
        trussH: 19.0 * S * towerHeightRatio,
        colW: 0.50 * S,
        deckThick: 0.28 * S,
        crownW: 5.2 * S, crownH: 0.95 * S,
        mastH: 4.4 * S * towerHeightRatio,
        rTank: 0.88 * S,
        rPipe: 0.16 * S,
        rMastBase: 0.26 * S,
        rBeacon: 0.28 * S
    });

    const matConcrete = makeMat('mat_uft_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTruss = makeMat('mat_uft_truss', 'primary_surface', { color: pal.truss, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines' });
    const matPrimary = makeMat('mat_uft_primary', 'secondary_trim', { color: pal.primary, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines' });
    const matDark = makeMat('mat_uft_dark', 'metal_hardware', { color: pal.dark, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72 });
    const matSteel = makeMat('mat_uft_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_uft_accent', 'secondary_trim', { color: pal.accent, roughness: 0.46, metalness: 0.18 });
    const matGlass = makeMat('mat_uft_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_uft_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_uft_truss) matByName.mat_uft_truss.color.set(p.truss);
        if (matByName.mat_uft_primary) matByName.mat_uft_primary.color.set(p.primary);
        if (matByName.mat_uft_concrete) matByName.mat_uft_concrete.color.set(p.concrete);
        if (matByName.mat_uft_dark) matByName.mat_uft_dark.color.set(p.dark);
        if (matByName.mat_uft_steel) matByName.mat_uft_steel.color.set(p.steel);
        if (matByName.mat_uft_accent) matByName.mat_uft_accent.color.set(p.accent);
        if (matByName.mat_uft_beacon) {
            matByName.mat_uft_beacon.color.set(g);
            setDayEmissive(matByName.mat_uft_beacon, g, 0.38);
            setNightEmissive(matByName.mat_uft_beacon, g, 1.70);
        }
    });

    const baseGroup = animGroup;
    const plinthMeshes = [];
    const trussMeshes = [];
    const cryoMeshes = [];

    // 1. Concrete Launch Apron, Plinth & Pump-Room Bunker
    const baseStep = makeMesh('tower_base_apron', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.10 * S, 1, 2.5), matConcrete);
    baseStep.position.set(0, L.stepH * 0.5, 0);
    baseGroup.add(baseStep);
    plinthMeshes.push(baseStep);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    baseGroup.add(plinth);
    plinthMeshes.push(plinth);

    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;
    const bunker = markNamedPart(makeMesh('tower_bunker_house', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerW, 0.14 * S, 2, 2.5, 0.94)), matPrimary));
    bunker.position.set(0, plinthTopY + L.bunkerH * 0.5 - 0.03 * S, 0);
    baseGroup.add(bunker);
    plinthMeshes.push(bunker);

    const bunkerTopY = plinthTopY + L.bunkerH - 0.03 * S;
    const bunkerCornice = makeMesh('tower_bunker_cornice', makeRoundedBox(L.bunkerW + 0.34 * S, 0.28 * S, L.bunkerW + 0.34 * S, 0.06 * S, 1, 2.5), matDark);
    bunkerCornice.position.set(0, bunkerTopY - 0.10 * S, 0);
    baseGroup.add(bunkerCornice);

    // Front recessed blast-door vestibule (+Z) + rear manifold bay (-Z)
    const entryPortal = markNamedPart(makeMesh('tower_blast_vestibule', makeRecessedPanel(2.3 * S, 1.95 * S, 0.62 * S, 0.26 * S, 0.44 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, plinthTopY + 0.98 * S, L.bunkerW * 0.5 + 0.04 * S);
    baseGroup.add(entryPortal);

    const rearBay = makeMesh('tower_rear_manifold_bay', makeRecessedPanel(2.6 * S, 1.65 * S, 0.52 * S, 0.22 * S, 0.34 * S, 0.04 * S, { upAxis: '-z' }), matDark);
    rearBay.position.set(0, plinthTopY + 1.05 * S, -L.bunkerW * 0.5 - 0.04 * S);
    baseGroup.add(rearBay);

    const buttressGeo = makeRoundedBox(0.64 * S, L.bunkerH * 0.86, 0.64 * S, 0.08 * S, 1, 2.5, 0.78);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`tower_bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matDark);
            buttress.position.set(sx * (L.bunkerW * 0.47), plinthTopY + L.bunkerH * 0.42, sz * (L.bunkerW * 0.47));
            baseGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    // 512px Launchpad Identification Plaque (+Z)
    const matPlaque = makeCanvasDecal('mat_uft_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(28, 28, 86, h - 56);
        ctx2d.fillStyle = '#1E242D';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('39A', 71, h * 0.5, 76);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('UMBILICAL FUEL', 136, h * 0.38, w - 164);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('LOX / LH2 CRYOGENIC', 136, h * 0.72, w - 164);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('tower_pad_plaque', bunker, matPlaque, [2.8 * S, 0.86 * S], {
        face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.022 * S, parent: baseGroup
    });

    // 2. Hero Asymmetry: Side Cryogenic Propellant Tanks & Vertical Feed Risers (-X Side)
    const tankProfile = [
        [0, 0], [L.rTank * 0.65, 0], [L.rTank * 0.94, 0.28 * S], [L.rTank, 0.65 * S],
        [L.rTank, 2.55 * S], [L.rTank * 0.92, 2.95 * S], [L.rTank * 0.52, 3.24 * S],
        [L.rTank * 0.22, 3.36 * S], [0, 3.36 * S]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 14);
    const cradleGeo = makeRoundedBox(L.rTank * 1.65, 0.42 * S, L.rTank * 1.65, 0.06 * S, 1, 2.5);
    const cryoPositions = [
        ['lox', -0.82, 0.22],
        ['lh2', -0.82, -0.26]
    ];
    const riserXs = [];
    for (const [tag, xRatio, zRatio] of cryoPositions) {
        const cradle = makeMesh(`cryo_cradle_${tag}`, cradleGeo, matDark);
        placeOnPlinth(cradle, plinth, { xRatio, zRatio, margin: 0.22 * S, embed: 0.04 * S });
        baseGroup.add(cradle);
        cryoMeshes.push(cradle);

        const tank = markNamedPart(makeMesh(`cryo_tank_${tag}`, tankGeo, matPrimary));
        tank.position.set(cradle.position.x, cradle.position.y + 0.16 * S, cradle.position.z);
        baseGroup.add(tank);
        cryoMeshes.push(tank);

        const band = makeMesh(`cryo_band_${tag}`, makeLatheProfile([
            [0, 0], [L.rTank * 1.04, 0], [L.rTank * 1.04, 0.22 * S], [0, 0.22 * S]
        ], 14), matAccent);
        band.position.set(tank.position.x, tank.position.y + 1.55 * S, tank.position.z);
        baseGroup.add(band);

        // Horizontal feed bridge from tank top into tower cryo riser
        const pipeZ = tank.position.z;
        const riserX = -L.trussHalf - 0.56 * S;
        riserXs.push({ tag, x: riserX, z: pipeZ });
        makeStrutBetween(`cryo_bridge_${tag}`,
            [tank.position.x, tank.position.y + 3.15 * S, pipeZ],
            [riserX, bunkerTopY + 0.85 * S, pipeZ],
            L.rPipe * 0.92, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: baseGroup }
        );
    }
    tankGeo.dispose();
    cradleGeo.dispose();

    // 3. Main 4-Column Lattice Truss Tower, Decks & Diagonal Cross-Bracing
    const trussBaseY = bunkerTopY - 0.04 * S;
    const trussTopY = trussBaseY + L.trussH;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.trussH, L.colW, 0.06 * S, 1, 2.5));
    const shoeGeo = makeRoundedBox(L.colW + 0.28 * S, 0.42 * S, L.colW + 0.28 * S, 0.06 * S, 1, 2.5);

    const colCoords = [
        ['fl', L.trussHalf, L.trussHalf],
        ['fr', -L.trussHalf, L.trussHalf],
        ['bl', L.trussHalf, -L.trussHalf],
        ['br', -L.trussHalf, -L.trussHalf]
    ];
    for (const [cid, cx, cz] of colCoords) {
        const col = markNamedPart(makeMesh(`truss_column_${cid}`, colGeo, matTruss));
        col.position.set(cx, trussBaseY + L.trussH * 0.5, cz);
        baseGroup.add(col);
        trussMeshes.push(col);

        const shoe = makeMesh(`truss_shoe_${cid}`, shoeGeo, matDark);
        shoe.position.set(cx, trussBaseY + 0.21 * S, cz);
        baseGroup.add(shoe);
    }
    colGeo.dispose();
    shoeGeo.dispose();

    // Service decks & diagonal X-bracing bays
    const bayCount = 5;
    const bayH = L.trussH / bayCount;
    const deckW = L.trussSpan + 0.44 * S;
    const deckGeo = makeRoundedBox(deckW, L.deckThick, deckW, 0.05 * S, 1, 2.5);
    const railGeoX = makeRoundedBox(deckW - 0.20 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5);

    for (let bi = 1; bi <= bayCount; bi++) {
        const yBot = trussBaseY + (bi - 1) * bayH;
        const yTop = trussBaseY + bi * bayH;

        if (bi < bayCount) {
            const deck = markNamedPart(makeMesh(`truss_service_deck_${bi}`, deckGeo, matDark));
            deck.position.set(0, yTop, 0);
            baseGroup.add(deck);
            trussMeshes.push(deck);

            const curbF = makeMesh(`truss_deck_curb_f_${bi}`, railGeoX, matAccent);
            curbF.position.set(0, yTop + 0.20 * S, deckW * 0.5 - 0.10 * S);
            const curbB = makeMesh(`truss_deck_curb_b_${bi}`, railGeoX, matAccent);
            curbB.position.set(0, yTop + 0.20 * S, -deckW * 0.5 + 0.10 * S);
            baseGroup.add(curbF, curbB);
        }

        // Cross-bracing on Left (+X), Right (-X), and Back (-Z) faces
        const braceR = 0.095 * S;
        const braceFaces = [
            ['l', [L.trussHalf, yBot, L.trussHalf], [L.trussHalf, yTop, -L.trussHalf], [L.trussHalf, yBot, -L.trussHalf], [L.trussHalf, yTop, L.trussHalf]],
            ['r', [-L.trussHalf, yBot, L.trussHalf], [-L.trussHalf, yTop, -L.trussHalf], [-L.trussHalf, yBot, -L.trussHalf], [-L.trussHalf, yTop, L.trussHalf]],
            ['b', [-L.trussHalf, yBot, -L.trussHalf], [L.trussHalf, yTop, -L.trussHalf], [L.trussHalf, yBot, -L.trussHalf], [-L.trussHalf, yTop, -L.trussHalf]]
        ];
        for (const [fTag, a1, b1, a2, b2] of braceFaces) {
            makeStrutBetween(`truss_brace_${bi}_${fTag}_a`, a1, b1, braceR, matTruss, { embed: 0.08 * S, radialSeg: 6, parent: baseGroup });
            makeStrutBetween(`truss_brace_${bi}_${fTag}_b`, a2, b2, braceR, matTruss, { embed: 0.08 * S, radialSeg: 6, parent: baseGroup });
        }
    }
    deckGeo.dispose();
    railGeoX.dispose();

    // Vertical Cryogenic Riser Pipes (-X face) with deck clamp brackets
    for (const rInfo of riserXs) {
        const pipeGeo = makeTaperedTube([
            [rInfo.x, bunkerTopY + 0.72 * S, rInfo.z],
            [rInfo.x, trussBaseY + L.trussH * 0.45, rInfo.z],
            [rInfo.x, trussTopY - 0.60 * S, rInfo.z]
        ], [L.rPipe, L.rPipe, L.rPipe * 0.88], 10, 8);
        const riser = markNamedPart(makeMesh(`cryo_riser_${rInfo.tag}`, pipeGeo, matSteel));
        baseGroup.add(riser);
        pipeGeo.dispose();

        for (let ci = 1; ci <= 4; ci++) {
            const cy = trussBaseY + bayH * ci;
            makeStrutBetween(`cryo_clamp_${rInfo.tag}_${ci}`,
                [rInfo.x, cy, rInfo.z],
                [-L.trussHalf, cy, rInfo.z],
                0.08 * S, matDark, { embed: 0.08 * S, radialSeg: 6, parent: baseGroup }
            );
        }
    }

    // Enclosed Crew Elevator Shaft Core (+X rear interior)
    const elevW = 1.45 * S;
    const elevH = L.trussH - 0.20 * S;
    const elevCore = markNamedPart(makeMesh('tower_elevator_shaft', makeRoundedBox(elevW, elevH, elevW, 0.08 * S, 1, 2.5), matPrimary));
    elevCore.position.set(L.trussHalf - 1.15 * S, trussBaseY + elevH * 0.5, -L.trussHalf + 1.15 * S);
    baseGroup.add(elevCore);

    const slitGeo = makeRoundedBox(0.36 * S, 1.35 * S, 0.10 * S, 0.03 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const sy = trussBaseY + L.trussH * (0.18 + si * 0.21);
        const slit = makeMesh(`elevator_window_${si + 1}`, slitGeo, matGlass, false);
        slit.position.set(elevCore.position.x, sy, elevCore.position.z - elevW * 0.5 - 0.02 * S);
        baseGroup.add(slit);
    }
    slitGeo.dispose();

    // 4. Articulated Umbilical Swing Arms (+Z Rocket Interface Side)
    let topArmPivot = null;
    let topArmLen = 4.6 * S;
    for (let ai = 0; ai < L.armCount; ai++) {
        const frac = L.armCount === 2 ? (0.44 + ai * 0.42) : (0.30 + (ai / (L.armCount - 1)) * 0.56);
        const armY = trussBaseY + L.trussH * frac;
        const isCrewArm = ai === L.armCount - 1;
        const armLen = (isCrewArm ? 4.8 : 3.9 + (ai % 2) * 0.55) * S;
        const armPivotX = isCrewArm ? L.trussHalf * 0.62 : -L.trussHalf * 0.72;
        const armPivotZ = L.trussHalf + 0.16 * S;

        const armPivot = mountPivotAtLocal(`umbilical_arm_${ai + 1}_pivot`, baseGroup, [armPivotX, armY, armPivotZ], {
            role: 'umbilical_swing_arm',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-85, 10] }
        });
        if (isCrewArm) {
            topArmPivot = armPivot;
            topArmLen = armLen;
        }

        const knuckle = makeMesh(`arm_hinge_knuckle_${ai + 1}`, makeRoundedBox(0.68 * S, 0.88 * S, 0.72 * S, 0.08 * S, 1, 2.5), matDark);
        knuckle.position.set(0, 0, -0.10 * S);
        armPivot.add(knuckle);

        const boomW = isCrewArm ? 0.96 * S : 0.62 * S;
        const boomH = isCrewArm ? 1.15 * S : 0.68 * S;
        const boom = markNamedPart(makeMesh(`umbilical_arm_boom_${ai + 1}`, makeRoundedBox(boomW, boomH, armLen, 0.08 * S, 1, 2.5), isCrewArm ? matPrimary : matTruss));
        boom.position.set(0, 0, armLen * 0.5);
        armPivot.add(boom);

        // Diagonal support stay under boom
        makeStrutBetween(`arm_stay_${ai + 1}`,
            [0, -0.45 * S, 0.12 * S],
            [0, -0.20 * S, armLen * 0.72],
            0.09 * S, matDark, { embed: 0.10 * S, radialSeg: 6, parent: armPivot }
        );

        // Flexible cryogenic umbilical hose hanging beneath arm
        const hoseGeo = makeTaperedTube([
            [0, -boomH * 0.32, 0.10 * S],
            [0, -boomH * 0.95, armLen * 0.48],
            [0, -boomH * 0.25, armLen * 0.92]
        ], [0.11 * S, 0.10 * S, 0.11 * S], 10, 6);
        const hose = makeMesh(`arm_cryo_hose_${ai + 1}`, hoseGeo, matSteel);
        armPivot.add(hose);
        hoseGeo.dispose();

        // Rocket-interface coupler head & status lamp
        const coupler = makeMesh(`arm_coupler_head_${ai + 1}`, makeRecessedPanel(boomW * 1.12, boomH * 1.06, 0.55 * S, 0.14 * S, 0.28 * S, 0.04 * S), matDark);
        coupler.position.set(0, 0, armLen + 0.14 * S);
        armPivot.add(coupler);

        const armBeacon = makeMesh(`arm_status_light_${ai + 1}`, makeRoundedBox(boomW * 0.72, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
        armBeacon.position.set(0, boomH * 0.56, armLen * 0.85);
        armPivot.add(armBeacon);
    }

    // 5. Crown Hammerhead Deck, Gantry Jib Crane & Lightning Arrestor Mast
    const crownDeck = markNamedPart(makeMesh('tower_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownW, 0.10 * S, 2, 2.5)), matDark));
    crownDeck.position.set(0, trussTopY + L.crownH * 0.5 - 0.04 * S, 0);
    baseGroup.add(crownDeck);
    trussMeshes.push(crownDeck);

    const crownTopY = trussTopY + L.crownH - 0.04 * S;
    const crownTrim = makeMesh('tower_crown_parapet', makeRoundedBox(L.crownW - 0.24 * S, 0.34 * S, L.crownW - 0.24 * S, 0.06 * S, 1, 2.5), matAccent);
    crownTrim.position.set(0, crownTopY + 0.14 * S, 0);
    baseGroup.add(crownTrim);

    // Hammerhead gantry crane jib (+Z cantilever)
    const jibLen = 3.8 * S;
    const craneHouse = markNamedPart(makeMesh('tower_crane_house', makeRoundedBox(2.2 * S, 1.35 * S, 2.4 * S, 0.10 * S, 1, 2.5), matPrimary));
    craneHouse.position.set(0.35 * S, crownTopY + 0.78 * S, -0.45 * S);
    baseGroup.add(craneHouse);

    const craneJib = markNamedPart(makeMesh('tower_gantry_jib', makeRoundedBox(0.66 * S, 0.56 * S, jibLen, 0.06 * S, 1, 2.5), matAccent));
    craneJib.position.set(0.35 * S, crownTopY + 1.25 * S, 0.65 * S + jibLen * 0.5);
    baseGroup.add(craneJib);

    const hoistBlock = makeMesh('tower_crane_hoist', makeRoundedBox(0.46 * S, 0.58 * S, 0.46 * S, 0.05 * S, 1, 2.5), matDark);
    hoistBlock.position.set(0.35 * S, crownTopY + 0.74 * S, 0.65 * S + jibLen * 0.84);
    baseGroup.add(hoistBlock);

    makeStrutBetween('tower_jib_stay_l',
        [0.62 * S, crownTopY + 2.35 * S, -0.25 * S],
        [0.62 * S, crownTopY + 1.45 * S, 0.65 * S + jibLen * 0.78],
        0.07 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: baseGroup }
    );
    makeStrutBetween('tower_jib_stay_r',
        [0.08 * S, crownTopY + 2.35 * S, -0.25 * S],
        [0.08 * S, crownTopY + 1.45 * S, 0.65 * S + jibLen * 0.78],
        0.07 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: baseGroup }
    );

    // Lightning arrestor mast + helical grounding ribbon + aviation warning beacon
    const mastBaseY = crownTopY + 0.22 * S;
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.45, 0], [L.rMastBase * 1.25, 0.45 * S],
        [L.rMastBase, 0.65 * S], [L.rMastBase * 0.42, L.mastH * 0.72],
        [0.055 * S, L.mastH], [0, L.mastH]
    ], 12);
    const mast = markNamedPart(makeMesh('tower_lightning_mast', mastGeo, matSteel));
    mast.position.set(-0.65 * S, mastBaseY, -0.55 * S);
    baseGroup.add(mast);
    mastGeo.dispose();

    const mastRibbonGeo = wrapRibbonOnSurface((y, t) => L.rMastBase * (1 - 0.65 * t) + 0.04 * S, mastBaseY + 0.65 * S, mastBaseY + L.mastH * 0.82, {
        turns: 2.0, samples: 24, thickness: 0.055 * S, width: 0.14 * S, embed: 0.015 * S
    });
    const mastRibbon = makeMesh('tower_mast_grounding_coil', mastRibbonGeo, matTruss);
    mastRibbon.position.set(-0.65 * S, 0, -0.55 * S);
    baseGroup.add(mastRibbon);
    mastRibbonGeo.dispose();

    const beaconTopY = mastBaseY + L.mastH;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(-0.65 * S, beaconTopY + L.rBeacon * 0.55, -0.55 * S);
    baseGroup.add(beacon);

    // Side telemetry dish mounted on crown house (-X)
    const dishGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0.24 * S], [0.64 * S, 0.28 * S], [0.56 * S, 0.32 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    dishGeo.rotateX(Math.PI * 0.42);
    const dish = makeMesh('tower_telemetry_dish', dishGeo, matPrimary);
    dish.position.set(-1.35 * S, crownTopY + 1.15 * S, 0.65 * S);
    baseGroup.add(dish);
    dishGeo.dispose();
    makeStrutBetween('tower_dish_post',
        [-1.35 * S, crownTopY + 0.18 * S, 0.65 * S],
        [-1.35 * S, crownTopY + 1.12 * S, 0.65 * S],
        0.10 * S, matDark, { embed: 0.10 * S, radialSeg: 6, parent: baseGroup }
    );

    // 6. Optional Launchpad Corner Floodlight Masts (hasFloodlights)
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.34 * S, 2.35 * S, 0.34 * S, 0.05 * S, 1, 2.5, 0.72);
        const headGeo = makeRoundedBox(0.76 * S, 0.42 * S, 0.48 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.62 * S, 0.28 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (const [fx, fz] of [[0.84, 0.84], [-0.84, 0.84], [0.84, -0.84], [-0.84, -0.84]]) {
            const post = makeMesh(`tower_flood_post_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.05 * S });
            baseGroup.add(post);

            const head = makeMesh(`tower_flood_head_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, headGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 1.24 * S, post.position.z);
            head.rotation.y = Math.atan2(-post.position.x, -post.position.z);
            head.rotation.x = -0.35;
            baseGroup.add(head);

            const lens = makeMesh(`tower_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(0, 0, 0.22 * S);
            head.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // Standard Landmark & Launchpad Sockets
    addSocket('front_entry', baseGroup, [0, plinthTopY, L.bunkerW * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', baseGroup, [-0.65 * S, beaconTopY + L.rBeacon + 0.25 * S, -0.55 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pipe_port_1', baseGroup, [-L.plinthW * 0.5 - 0.15 * S, plinthTopY + 1.15 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    if (topArmPivot) {
        addSocket('umbilical_tip_1', topArmPivot, [0, 0, topArmLen + 0.46 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_exhaust'] });
    }

    // Analytical Architecture Colliders
    addAutoCollider(plinthMeshes, { name: 'col_tower_plinth', type: 'box', parentNode: baseGroup, layer: 'architecture' });
    addAutoCollider(trussMeshes, { name: 'col_tower_truss', type: 'box', parentNode: baseGroup, layer: 'architecture' });
    addAutoCollider(cryoMeshes, { name: 'col_cryo_manifold', type: 'box', parentNode: baseGroup, layer: 'architecture' });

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