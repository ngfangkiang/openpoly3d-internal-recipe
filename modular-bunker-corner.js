// Asset: modular_bunker_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Reinforced 2m modular bunker bastion corner with twin hinged armored blast shutters, recessed firing embrasure, rear interior utility niche, and optional roof ballistic parapet & tactical comms beacon.
export const meta = {
    id: 'modular_bunker_corner',
    name: 'Modular Bunker Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'tiling_wall', 'fortification'],
    sceneTags: ['bunker', 'corner', 'modular', 'fortification', 'industrial', 'concrete', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_concrete', options: ['tactical_concrete', 'desert_outpost', 'arctic_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRoofShield: { type: 'boolean', group: 'structure', default: true },
        hasBeaconRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Bastion Corner', values: { colorway: 'tactical_concrete', accentColor: '', wallHeight: 3.0, hasRoofShield: true, hasBeaconRig: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bunker Wall', values: { colorway: 'tactical_concrete', accentColor: '', wallHeight: 2.6, hasRoofShield: false, hasBeaconRig: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Desert Outpost Open', values: { colorway: 'desert_outpost', accentColor: '', wallHeight: 3.4, hasRoofShield: true, hasBeaconRig: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Watch Alert', values: { colorway: 'tactical_concrete', accentColor: '#FF9E2C', wallHeight: 2.8, hasRoofShield: true, hasBeaconRig: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Arctic Comms Bastion', values: { colorway: 'arctic_fortress', accentColor: '#00E5FF', wallHeight: 3.2, hasRoofShield: false, hasBeaconRig: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_straight_wall', 'modular_bunker_blast_door', 'modular_bunker_roof_turret', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_concrete', 'desert_outpost', 'arctic_fortress'], 'tactical_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRoofShield = options.hasRoofShield !== undefined ? Boolean(options.hasRoofShield) : true;
    const hasBeaconRig = options.hasBeaconRig !== undefined ? Boolean(options.hasBeaconRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRoofShield, hasBeaconRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_concrete: { concrete: '#727A84', trim: '#4F5660', steel: '#5B6470', iron: '#343A42', brass: '#C99A49', glass: '#7FC2E6', beacon: '#FF9E2C', stripe: '#E5A92B' },
        desert_outpost: { concrete: '#B89E7A', trim: '#877256', steel: '#635C52', iron: '#3A3631', brass: '#D4A24C', glass: '#8FD3F4', beacon: '#FF9E2C', stripe: '#D98C2B' },
        arctic_fortress: { concrete: '#C8D3DC', trim: '#7E8E9E', steel: '#5A6B7C', iron: '#323C46', brass: '#B8C4D0', glass: '#9CE0FF', beacon: '#00E5FF', stripe: '#E07A2F' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.44,
        wingW: 0.56,
        wingCenterX: 0.72,
        dadoH: 0.46,
        corniceH: 0.24,
        bastionFrontZ: 0.44,
        bastionRearZ: -0.36,
        embrasureY: Math.min(wallHeight - 0.88, 1.82),
        embrasureW: 0.66,
        embrasureH: 0.46,
        embrasureD: 0.24,
        embrasureZ: 0.52,
        shutterH: 0.36,
        shutterLeafW: 0.268,
        shutterThick: 0.042,
        hasRoofShield,
        hasBeaconRig
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.05,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(30, 34, 40, 0.84)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BASTION C', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });

    const matHazardDecal = makeCanvasDecal('mat_bunker_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24282E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 18, h);
            ctx.lineTo(x + 18 + h * 0.75, 0);
            ctx.lineTo(x + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 64, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_bunker_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_bunker_beacon, bHex, 1.55);
        }
    });

    const bodyH = L.wallH - L.corniceH;
    const wingGeo = makeRoundedBox(L.wingW, bodyH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.wingW - 0.008, L.dadoH, L.wallD + 0.06, 0.014, 1, 2.5);
    const wingCorniceGeo = makeRoundedBox(L.wingW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wingMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * L.wingCenterX;
        const wing = markNamedPart(makeMesh(`wall_wing_${tag}`, wingGeo, matConcrete));
        wing.position.set(wx, bodyH * 0.5, 0);
        animGroup.add(wing);
        wingMeshes.push(wing);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(wx, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const cornice = makeMesh(`wall_cornice_${tag}`, wingCorniceGeo, matTrim);
        cornice.position.set(wx, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);

        const rib = makeMesh(`wing_seam_rib_${tag}`, makeRoundedBox(0.08, bodyH - L.dadoH - 0.08, L.wallD + 0.04, 0.008, 1, 2.4), matTrim);
        rib.position.set(sgn * 0.74, L.dadoH + (bodyH - L.dadoH) * 0.5, 0);
        animGroup.add(rib);
    }
    wingGeo.dispose();
    dadoGeo.dispose();
    wingCorniceGeo.dispose();

    const bastionPts = [
        [-0.36, L.bastionFrontZ], [0.36, L.bastionFrontZ],
        [0.54, 0.24], [0.54, -0.26],
        [0.38, L.bastionRearZ], [-0.38, L.bastionRearZ],
        [-0.54, -0.26], [-0.54, 0.24]
    ];
    const bastionCoreGeo = makeBeveledExtrude(bastionPts, bodyH, 0.016, { axis: 'y', cornerRadius: 0.02, bevelSegments: 2 });
    const bastionCore = markNamedPart(makeMesh('bastion_core', bastionCoreGeo, matConcrete));
    bastionCore.position.set(0, bodyH * 0.5, 0);
    animGroup.add(bastionCore);
    bastionCoreGeo.dispose();

    const plinthPts = bastionPts.map(([px, pz]) => [px * 1.07, pz * 1.09]);
    const bastionPlinthGeo = makeBeveledExtrude(plinthPts, L.dadoH + 0.04, 0.018, { axis: 'y', cornerRadius: 0.02, bevelSegments: 2 });
    const bastionPlinth = markNamedPart(makeMesh('bastion_plinth', bastionPlinthGeo, matTrim));
    bastionPlinth.position.set(0, (L.dadoH + 0.04) * 0.5, 0);
    animGroup.add(bastionPlinth);
    bastionPlinthGeo.dispose();

    const crownPts = bastionPts.map(([px, pz]) => [px * 1.09, pz * 1.12]);
    const bastionCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.corniceH, 0.016, { axis: 'y', cornerRadius: 0.02, bevelSegments: 2 }));
    const bastionCrown = markNamedPart(makeMesh('bastion_crown', bastionCrownGeo, matTrim));
    bastionCrown.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(bastionCrown);
    bastionCrownGeo.dispose();

    const embrasureBay = markNamedPart(makeMesh(
        'embrasure_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.embrasureW, L.embrasureH, L.embrasureD, 0.06, 0.19, 0.010)),
        matSteel
    ));
    embrasureBay.position.set(0, L.embrasureY, L.embrasureZ);
    embrasureBay.userData.aoOccluder = false;
    animGroup.add(embrasureBay);

    const embrasureGlass = makeMesh('embrasure_glass', makeRoundedBox(0.50, 0.28, 0.018, 0.004, 1, 2.2), matGlass, false);
    embrasureGlass.position.set(0, L.embrasureY, L.embrasureZ - 0.048);
    animGroup.add(embrasureGlass);

    const embrasureMullion = makeMesh('embrasure_mullion', makeRoundedBox(0.036, 0.34, 0.042, 0.006, 1, 2.4), matIron);
    embrasureMullion.position.set(0, L.embrasureY, L.embrasureZ - 0.025);
    animGroup.add(embrasureMullion);

    const embrasureGlow = makeMesh('embrasure_glow_bar', makeRoundedBox(0.46, 0.024, 0.016, 0.004, 1, 2.2), matBeacon, false);
    embrasureGlow.position.set(0, L.embrasureY + 0.135, L.embrasureZ - 0.056);
    animGroup.add(embrasureGlow);

    const shutterFrontZ = L.embrasureZ + L.embrasureD * 0.5 + 0.005;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW * 0.84, 0.032, 0.022, 0.005, 1, 2.5));
    const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.058, 8);
    const handleGeo = makeRoundedBox(0.022, 0.095, 0.026, 0.005, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pivotX = sgn * (L.embrasureW * 0.5 - 0.055);
        const limitsY = sgn < 0 ? [-110, 0] : [0, 110];
        const openRad = sgn < 0 ? -openAmount * 1.75 : openAmount * 1.75;

        const shutterPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.embrasureY, shutterFrontZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

        const leafCenterX = -sgn * (L.shutterLeafW * 0.5);
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW, L.shutterH, L.shutterThick, 0.008, 2, 2.4)), matSteel));
        leaf.position.set(leafCenterX, 0, L.shutterThick * 0.5);
        shutterOff.add(leaf);

        for (const [ri, ry] of [[1, -0.10], [2, 0.10]]) {
            const rib = makeMesh(`shutter_rib_${tag}_${ri}`, ribGeo, matIron);
            rib.position.set(leafCenterX, ry, L.shutterThick + 0.006);
            shutterOff.add(rib);

            const knuckle = makeMesh(`shutter_hinge_${tag}_${ri}`, knuckleGeo, matBrass);
            knuckle.position.set(0, ry, 0.004);
            animGroup.add(knuckle);
            knuckle.position.set(pivotX, L.embrasureY + ry, shutterFrontZ + 0.004);
        }

        const handle = makeMesh(`shutter_handle_${tag}`, handleGeo, matBrass);
        handle.position.set(-sgn * (L.shutterLeafW * 0.82), 0, L.shutterThick + 0.014);
        shutterOff.add(handle);
    }
    ribGeo.dispose();
    knuckleGeo.dispose();
    handleGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armorPlate = makeMesh(`corner_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24, 1.32, 0.042, 0.008, 1, 2.5)), matSteel);
        armorPlate.position.set(sgn * 0.455, 1.36, 0.345);
        armorPlate.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(armorPlate);

        for (const [ri, ry] of [[1, 0.86], [2, 1.86]]) {
            const rivet = makeMesh(`corner_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            rivet.position.set(sgn * 0.472, ry, 0.362);
            rivet.rotation.set(Math.PI * 0.5, 0, -sgn * Math.PI * 0.25);
            animGroup.add(rivet);
        }

        const buttress = makeMesh(`bastion_buttress_${tag}`, makeRoundedBox(0.14, 0.68, 0.22, 0.012, 1, 2.4), matTrim);
        buttress.position.set(sgn * 0.48, 0.34, 0.35);
        buttress.rotation.y = sgn * Math.PI * 0.25;
        animGroup.add(buttress);
    }
    rivetGeo.dispose();

    const rearNiche = markNamedPart(makeMesh(
        'rear_interior_niche',
        makeRecessedPanel(0.54, 0.72, 0.16, 0.05, 0.10, 0.008, { upAxis: '-z' }),
        matIron
    ));
    rearNiche.position.set(0, 1.34, L.bastionRearZ - 0.03);
    rearNiche.userData.aoOccluder = false;
    animGroup.add(rearNiche);

    const conduitPts = [
        [0.32, 0.18, L.bastionRearZ - 0.03],
        [0.32, L.wallH - 0.34, L.bastionRearZ - 0.03],
        [0.24, L.wallH - 0.26, L.bastionRearZ + 0.04]
    ];
    const rearConduit = makeMesh('rear_conduit_pipe', makeTaperedTube(conduitPts, 0.024, 14, 8), matBrass);
    animGroup.add(rearConduit);

    const clampGeo = makeRoundedBox(0.068, 0.032, 0.056, 0.005, 1, 2.4);
    for (const [ci, cy] of [[1, 0.78], [2, 1.82]]) {
        const cMesh = makeMesh(`rear_conduit_clamp_${ci}`, clampGeo, matIron);
        cMesh.position.set(0.32, cy, L.bastionRearZ - 0.022);
        animGroup.add(cMesh);
    }
    clampGeo.dispose();

    const junctionBox = makeMesh('rear_junction_box', makeRoundedBox(0.18, 0.22, 0.08, 0.008, 1, 2.4), matSteel);
    junctionBox.position.set(-0.34, 1.24, L.bastionRearZ - 0.035);
    animGroup.add(junctionBox);

    const roofDeck = makeMesh('roof_deck_pad', makeRoundedBox(1.88, 0.04, 0.42, 0.008, 1, 2.4), matTrim);
    roofDeck.position.set(0, L.wallH + 0.02, 0);
    animGroup.add(roofDeck);

    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.22, 0], [0.22, 0.04], [0.18, 0.06], [0.17, 0.13], [0.12, 0.16], [0, 0.16]
    ], 14);
    const roofCupola = markNamedPart(makeMesh('roof_cupola_vent', cupolaGeo, matSteel));
    roofCupola.position.set(-0.14, L.wallH + 0.02, 0.08);
    animGroup.add(roofCupola);
    cupolaGeo.dispose();

    if (L.hasRoofShield) {
        const shieldFront = markNamedPart(makeMesh('roof_shield_front', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.36, 0.08, 0.012, 1, 2.5)), matSteel));
        shieldFront.position.set(0, L.wallH + 0.18, L.bastionFrontZ - 0.02);
        animGroup.add(shieldFront);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideShield = makeMesh(`roof_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.34, 0.075, 0.010, 1, 2.5)), matSteel);
            sideShield.position.set(sgn * 0.46, L.wallH + 0.17, 0.31);
            sideShield.rotation.y = sgn * Math.PI * 0.25;
            animGroup.add(sideShield);

            makeStrutBetween(`roof_shield_strut_${tag}`, [sgn * 0.28, L.wallH + 0.02, 0.18], [sgn * 0.28, L.wallH + 0.28, L.bastionFrontZ - 0.02], 0.022, matIron, { embed: 0.02, parent: animGroup });
        }
    }

    if (L.hasBeaconRig) {
        const bx = 0.36;
        const bz = -0.10;
        const beaconBase = makeMesh('beacon_mount_base', makeRoundedBox(0.18, 0.08, 0.18, 0.010, 1, 2.4), matIron);
        beaconBase.position.set(bx, L.wallH + 0.06, bz);
        animGroup.add(beaconBase);

        const beaconLensGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.058, 0.09], [0.044, 0.13], [0, 0.13]], 12);
        const beaconLens = markNamedPart(makeMesh('beacon_strobe_lens', beaconLensGeo, matBeacon, false));
        beaconLens.position.set(bx, L.wallH + 0.09, bz);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();

        const beaconCap = makeMesh('beacon_cap', new THREE.CylinderGeometry(0.064, 0.064, 0.022, 12), matBrass);
        beaconCap.position.set(bx, L.wallH + 0.225, bz);
        animGroup.add(beaconCap);

        const mastPts = [[bx + 0.12, L.wallH + 0.02, bz - 0.04], [bx + 0.12, L.wallH + 0.42, bz - 0.04], [bx + 0.14, L.wallH + 0.78, bz - 0.06]];
        const commsMast = markNamedPart(makeMesh('comms_antenna_mast', makeTaperedTube(mastPts, [0.022, 0.014, 0.006], 10, 8), matIron));
        animGroup.add(commsMast);
    }

    mountSurfaceDecal('decal_sector_plate', bastionCore, matStencilDecal, [0.42, 0.21], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.34], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hazard_stripe', bastionPlinth, matHazardDecal, [0.54, 0.12], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.04], conformToSurface: 'auto'
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, 1.34, L.bastionRearZ - 0.04], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(wingMeshes, { name: 'col_bunker_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bastionCore, bastionCrown, embrasureBay], { name: 'col_bastion_core', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}