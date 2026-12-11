// Asset: flatbed_train_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (single-root chassis_pivot -> twin swiveling bogies -> 4 flanged rail wheelsets)
// Features: Fishbelly steel underframe, planked oak deck, configurable end bulkheads & side stakes, articulated ramp/locker/handbrake, 512px rail stencils.

export const meta = {
    id: 'flatbed_train_car',
    name: 'Flatbed Train Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_compartment'],
    sceneTags: ['train', 'railcar', 'flatbed', 'freight', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'freight_oxide', options: ['freight_oxide', 'industrial_yellow', 'steel_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.4 },
        deckConfig: { type: 'select', group: 'structure', default: 'bulkhead_stakes', options: ['bulkhead_stakes', 'bulkhead_only', 'stakes_only', 'plain_flatbed'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bulkhead Freight', values: { colorway: 'freight_oxide', accentColor: '', carLength: 6.4, deckConfig: 'bulkhead_stakes', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Plain Flatcar', values: { colorway: 'steel_blue', accentColor: '', carLength: 5.2, deckConfig: 'plain_flatbed', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Long Haul', values: { colorway: 'industrial_yellow', accentColor: '', carLength: 7.6, deckConfig: 'bulkhead_stakes', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Bulkhead Run', values: { colorway: 'freight_oxide', accentColor: '#FF9E2C', carLength: 6.4, deckConfig: 'bulkhead_only', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Stake Car', values: { colorway: 'industrial_yellow', accentColor: '#00E5FF', carLength: 6.0, deckConfig: 'stakes_only', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['diesel_freight_locomotive', 'boxcar_freight_wagon', 'railway_straight_track_6m', 'shipping_cargo_container'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['freight_oxide', 'industrial_yellow', 'steel_blue'], 'freight_oxide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.2, 7.6, 6.4);
    const deckConfig = pick(options.deckConfig, ['bulkhead_stakes', 'bulkhead_only', 'stakes_only', 'plain_flatbed'], 'bulkhead_stakes');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, deckConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        freight_oxide: { frame: '#8E3A32', trim: '#2E343D', wood: '#9C6B3F', woodDark: '#7A512D', stake: '#B57B46', light: '#FF9E2C', stencil: '#FFF6E5' },
        industrial_yellow: { frame: '#D69A28', trim: '#262B33', wood: '#8F643C', woodDark: '#6D4A2A', stake: '#3A414A', light: '#00E5FF', stencil: '#1E2229' },
        steel_blue: { frame: '#3B638C', trim: '#252B33', wood: '#A47548', woodDark: '#7E5632', stake: '#C48D52', light: '#FF9E2C', stencil: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.freight_oxide;
    const lightHex = resolveHex(accentColor, pal.light);

    const hasBulkheads = deckConfig === 'bulkhead_stakes' || deckConfig === 'bulkhead_only';
    const hasSideStakes = deckConfig === 'bulkhead_stakes' || deckConfig === 'stakes_only';

    const rWheel = 0.38 * S;
    const rFlange = 0.42 * S;
    const length = carLength * S;
    const width = 2.34 * S;
    const railGaugeHalf = 0.72 * S;
    const bogieFrameHalfW = 0.94 * S;
    const bogieAxleHalfSpan = 0.62 * S;
    const frontBogieZ = length * 0.305;
    const rearBogieZ = -length * 0.305;
    const deckBottomY = 0.96 * S;
    const sillH = 0.24 * S;
    const deckTopY = deckBottomY + sillH + 0.065 * S;
    const bulkheadH = 1.62 * S;

    const L = strictLayout({
        S, length, width, halfL: length * 0.5, halfW: width * 0.5,
        rWheel, rFlange, wheelW: 0.135 * S, rAxle: 0.065 * S,
        railGaugeHalf, bogieFrameHalfW, bogieAxleHalfSpan,
        frontBogieZ, rearBogieZ, bogiePivotY: rFlange + 0.30 * S,
        deckBottomY, sillH, deckTopY, bulkheadH,
        stakeH: 1.24 * S, hasBulkheads, hasSideStakes,
        rTank: 0.17 * S, rBrakeWheel: 0.21 * S
    });

    const matFrame = makeMat('mat_rail_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_rail_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRailWheel = makeMat('mat_rail_wheel', 'metal_hardware', {
        color: '#6C7582', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBrightSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_deck_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_deck_wood_alt', 'wood_natural', {
        color: pal.woodDark, roughness: 0.82, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matStake = makeMat('mat_side_stake', 'wood_natural', {
        color: pal.stake, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matHose = makeMat('mat_air_hose', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMarkerAmber = makeMat('mat_marker_amber', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEotRed = makeMat('mat_eot_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matSideStencil = makeCanvasDecal('decal_rail_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D 48201', 18, h * 0.36, 280);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CAPY 70T   LD LMT 154000', 18, h * 0.76, 330);
        ctx.fillStyle = '#F2C14E';
        ctx.fillRect(370, 22, 124, 84);
        ctx.fillStyle = '#1E2229';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FLAT', 432, 56, 110);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CLASS-F', 432, 88, 110);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08 });

    const matHazardDecal = makeCanvasDecal('decal_end_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 32, 0);
            ctx.lineTo(x + 32 - h * 0.75, h);
            ctx.lineTo(x - h * 0.75, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1C2026';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.50, metalness: 0.06, transparent: false });

    const matBulkheadPlacard = makeCanvasDecal('decal_bulkhead_placard', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HEAVY FREIGHT', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#E6A82E';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MAX DECK LOAD 70 TON', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.freight_oxide;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.trim);
        if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
        if (matByName.mat_deck_wood_alt) matByName.mat_deck_wood_alt.color.set(p.woodDark);
        if (matByName.mat_side_stake) matByName.mat_side_stake.color.set(p.stake);
        if (matByName.mat_marker_amber) {
            matByName.mat_marker_amber.color.set(lx);
            setDayEmissive(matByName.mat_marker_amber, lx, 0.28);
            setNightEmissive(matByName.mat_marker_amber, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // Fishbelly center sill (extruded along X)
    const bellyDrop = 0.24 * S;
    const bellySpanZ = L.frontBogieZ - 0.82 * S;
    const centerSillPts = [
        [-L.halfL + 0.08 * S, L.deckBottomY],
        [L.halfL - 0.08 * S, L.deckBottomY],
        [L.halfL - 0.08 * S, L.deckBottomY - 0.14 * S],
        [bellySpanZ + 0.36 * S, L.deckBottomY - 0.14 * S],
        [bellySpanZ, L.deckBottomY - 0.14 * S - bellyDrop],
        [-bellySpanZ, L.deckBottomY - 0.14 * S - bellyDrop],
        [-bellySpanZ - 0.36 * S, L.deckBottomY - 0.14 * S],
        [-L.halfL + 0.08 * S, L.deckBottomY - 0.14 * S]
    ];
    const centerSillGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(centerSillPts, 0.34 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    const centerSill = markNamedPart(makeMesh('fishbelly_center_sill', centerSillGeo, matDarkIron));
    chassisPivot.add(centerSill);
    centerSillGeo.dispose();

    // Main left & right steel side sills + end buffer beams
    const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.sillH, L.length, 0.016 * S, 2, 2.5));
    let sideSillL = null;
    let sideSillR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = markNamedPart(makeMesh(`side_sill_${tag}`, sideSillGeo, matFrame));
        sill.position.set(sgn * (L.halfW - 0.07 * S), L.deckBottomY + L.sillH * 0.5, 0);
        chassisPivot.add(sill);
        if (sgn > 0) sideSillL = sill; else sideSillR = sill;

        // Top & bottom flange lip on outer side sill
        const lipGeo = makeRoundedBox(0.036 * S, 0.028 * S, L.length - 0.04 * S, 0.006 * S, 1, 2.5);
        for (const dy of [-L.sillH * 0.44, L.sillH * 0.44]) {
            const lip = makeMesh(`side_sill_lip_${tag}_${dy > 0 ? 't' : 'b'}`, lipGeo, matDarkIron);
            lip.position.set(sgn * (L.halfW + 0.008 * S), L.deckBottomY + L.sillH * 0.5 + dy, 0);
            chassisPivot.add(lip);
        }
        lipGeo.dispose();
    }
    sideSillGeo.dispose();

    // Side reporting-mark stencils (512px)
    if (sideSillL) {
        mountSurfaceDecal('decal_stencil_l', sideSillL, matSideStencil, [1.45 * S, 0.16 * S], { face: '+x', surfaceOffset: 0.005, offsetUV: [0, 0] });
    }
    if (sideSillR) {
        mountSurfaceDecal('decal_stencil_r', sideSillR, matSideStencil, [1.45 * S, 0.16 * S], { face: '-x', surfaceOffset: 0.005, offsetUV: [0, 0] });
    }

    const endBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, L.sillH + 0.03 * S, 0.18 * S, 0.018 * S, 2, 2.4));
    const endBeamF = markNamedPart(makeMesh('end_buffer_beam_f', endBeamGeo, matFrame));
    endBeamF.position.set(0, L.deckBottomY + L.sillH * 0.5, L.halfL - 0.06 * S);
    const endBeamR = markNamedPart(makeMesh('end_buffer_beam_r', endBeamGeo, matFrame));
    endBeamR.position.set(0, L.deckBottomY + L.sillH * 0.5, -L.halfL + 0.06 * S);
    chassisPivot.add(endBeamF, endBeamR);
    endBeamGeo.dispose();

    // Hazard chevron decals on front & rear buffer beams (clear of center coupler pocket)
    for (const [beam, faceTag, face] of [[endBeamF, 'f', '+z'], [endBeamR, 'r', '-z']]) {
        for (const sgn of [-1, 1]) {
            mountSurfaceDecal(`decal_hazard_${faceTag}_${sgn > 0 ? 'l' : 'r'}`, beam, matHazardDecal, [0.68 * S, 0.14 * S], {
                face, surfaceOffset: 0.005, offsetUV: [sgn * 0.72 * S, 0]
            });
        }
    }

    // Transverse cross-bearers & bogie bolsters
    const crossGeo = makeRoundedBox(L.width - 0.24 * S, 0.15 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    const crossZs = [L.frontBogieZ, L.rearBogieZ, -0.75 * S, 0.75 * S, 0];
    for (const [idx, cz] of crossZs.entries()) {
        const beam = makeMesh(`cross_bearer_${idx}`, crossGeo, matDarkIron);
        beam.position.set(0, L.deckBottomY + 0.04 * S, cz);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    // Sub-deck steel floor plate (prevents light leaks between timber planks)
    const subDeck = makeMesh('sub_deck_plate', makeRoundedBox(L.width - 0.16 * S, 0.04 * S, L.length - 0.16 * S, 0.008 * S, 1, 2.5), matDarkIron);
    subDeck.position.set(0, L.deckBottomY + L.sillH - 0.015 * S, 0);
    chassisPivot.add(subDeck);

    // ---- 2. Planked Heavy Timber Deck & Recessed Tie-Down Anchors ----
    const deckUsableL = L.length - (L.hasBulkheads ? 0.42 * S : 0.22 * S);
    const plankCount = Math.max(14, Math.round(deckUsableL / (0.28 * S)));
    const plankPitch = deckUsableL / plankCount;
    const plankD = plankPitch - 0.014 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.18 * S, 0.068 * S, plankD, 0.010 * S, 1, 2.4));
    for (let i = 0; i < plankCount; i++) {
        const pz = -deckUsableL * 0.5 + (i + 0.5) * plankPitch;
        const pMat = (i % 3 === 0) ? matWoodAlt : matWood;
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, pMat);
        plank.position.set(0, L.deckTopY - 0.032 * S + (rand() - 0.5) * 0.004 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.004;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Deck edge steel rubbing strips + tie-down D-rings
    const rubGeo = makeRoundedBox(0.06 * S, 0.024 * S, deckUsableL, 0.006 * S, 1, 2.4);
    const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12);
    ringGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rub = makeMesh(`deck_rub_rail_${tag}`, rubGeo, matDarkIron);
        rub.position.set(sgn * (L.halfW - 0.09 * S), L.deckTopY + 0.010 * S, 0);
        chassisPivot.add(rub);
        for (let k = -2; k <= 2; k++) {
            const rz = k * (deckUsableL * 0.20);
            const ring = makeMesh(`tie_down_ring_${tag}_${k + 2}`, ringGeo, matBrightSteel);
            ring.position.set(sgn * (L.halfW - 0.14 * S), L.deckTopY + 0.018 * S, rz);
            chassisPivot.add(ring);
        }
    }
    rubGeo.dispose();
    ringGeo.dispose();

    // ---- 3. Side Stake Pockets & Optional Tall Cargo Stakes ----
    const pocketCount = Math.max(4, Math.round(deckUsableL / (1.08 * S)));
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.13 * S, 0.012 * S, 1, 2.4));
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.stakeH, 0.094 * S, 0.012 * S, 2, 2.4));
    const ferruleGeo = makeRoundedBox(0.094 * S, 0.055 * S, 0.106 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < pocketCount; i++) {
            const t = pocketCount > 1 ? (i / (pocketCount - 1)) - 0.5 : 0;
            const sz = t * (deckUsableL - 0.52 * S);
            const pocket = makeMesh(`stake_pocket_${tag}_${i}`, pocketGeo, matDarkIron);
            pocket.position.set(sgn * (L.halfW + 0.032 * S), L.deckBottomY + L.sillH * 0.56, sz);
            chassisPivot.add(pocket);

            if (L.hasSideStakes) {
                const stake = makeMesh(`cargo_stake_${tag}_${i}`, stakeGeo, matStake);
                stake.position.set(sgn * (L.halfW + 0.032 * S), L.deckTopY + L.stakeH * 0.5 - 0.06 * S, sz);
                const cap = makeMesh(`stake_cap_${tag}_${i}`, ferruleGeo, matDarkIron);
                cap.position.set(sgn * (L.halfW + 0.032 * S), L.deckTopY + L.stakeH - 0.075 * S, sz);
                chassisPivot.add(stake, cap);
            }
        }
    }
    pocketGeo.dispose();
    stakeGeo.dispose();
    ferruleGeo.dispose();

    // ---- 4. Optional Heavy Reinforced End Bulkheads + Diagonal Safety Grab Ladders ----
    if (L.hasBulkheads) {
        const bhWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.08 * S, L.bulkheadH, 0.14 * S, 0.018 * S, 2, 2.4));
        const bhCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.11 * S, 0.20 * S, 0.016 * S, 2, 2.4));
        const bhRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.bulkheadH - 0.12 * S, 0.16 * S, 0.012 * S, 1, 2.5));
        const gussetPts = [[0, 0], [0.46 * S, 0], [0.04 * S, 0.62 * S], [0, 0.62 * S]];
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.07 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));

        for (const [endTag, endSgn] of [['f', 1], ['r', -1]]) {
            const bhZ = endSgn * (L.halfL - 0.17 * S);
            const wall = markNamedPart(makeMesh(`bulkhead_wall_${endTag}`, bhWallGeo, matFrame));
            wall.position.set(0, L.deckTopY + L.bulkheadH * 0.5 - 0.03 * S, bhZ);
            const cap = makeMesh(`bulkhead_cap_${endTag}`, bhCapGeo, matDarkIron);
            cap.position.set(0, L.deckTopY + L.bulkheadH + 0.01 * S, bhZ);
            chassisPivot.add(wall, cap);

            // Outer bulkhead placard decal
            mountSurfaceDecal(`decal_bh_${endTag}`, wall, matBulkheadPlacard, [1.05 * S, 0.52 * S], {
                face: endSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005, offsetUV: [0, 0.14 * S]
            });

            // 4 vertical stiffener posts on the outer bulkhead face
            for (const rx of [-0.94 * S, -0.34 * S, 0.34 * S, 0.94 * S]) {
                const rib = makeMesh(`bulkhead_rib_${endTag}_${rx > 0 ? 'p' : 'n'}${Math.round(Math.abs(rx) * 10)}`, bhRibGeo, matDarkIron);
                rib.position.set(rx, L.deckTopY + L.bulkheadH * 0.5 - 0.02 * S, bhZ + endSgn * 0.05 * S);
                chassisPivot.add(rib);
            }

            // Twin interior steel knee gussets bracing bulkhead into deck
            for (const sgn of [-1, 1]) {
                const gusset = makeMesh(`bulkhead_gusset_${endTag}_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matDarkIron);
                gusset.position.set(sgn * (L.halfW - 0.16 * S), L.deckTopY - 0.02 * S, bhZ - endSgn * 0.06 * S);
                if (endSgn > 0) gusset.rotation.y = Math.PI;
                chassisPivot.add(gusset);
            }

            // Asymmetric railway corner grab ladder (front-left & rear-right)
            const ladSgn = endSgn;
            const ladX = ladSgn * (L.halfW + 0.03 * S);
            const ladZ = bhZ - endSgn * 0.08 * S;
            for (let r = 0; r < 5; r++) {
                const ry = L.deckTopY + 0.18 * S + r * 0.28 * S;
                makeStrutBetween(`grab_rung_${endTag}_${r}`, [ladX, ry, ladZ - 0.14 * S], [ladX, ry, ladZ + 0.14 * S], 0.015 * S, matBrightSteel, { parent: chassisPivot });
            }
            makeStrutBetween(`grab_rail_${endTag}_a`, [ladX, L.deckTopY + 0.06 * S, ladZ - 0.14 * S], [ladX, L.deckTopY + L.bulkheadH - 0.08 * S, ladZ - 0.14 * S], 0.018 * S, matDarkIron, { parent: chassisPivot });
            makeStrutBetween(`grab_rail_${endTag}_b`, [ladX, L.deckTopY + 0.06 * S, ladZ + 0.14 * S], [ladX, L.deckTopY + L.bulkheadH - 0.08 * S, ladZ + 0.14 * S], 0.018 * S, matDarkIron, { parent: chassisPivot });
        }

        bhWallGeo.dispose();
        bhCapGeo.dispose();
        bhRibGeo.dispose();
        gussetGeo.dispose();
    }

    // ---- 5. Asymmetric Underframe Equipment: Air Brake Tanks (+X) & Openable Tool Locker (-X) ----
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, 0.92 * S], [L.rTank * 0.72, 0.98 * S], [0, 1.0 * S]
    ], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const mainTank = markNamedPart(makeMesh('air_brake_reservoir', tankGeo, matDarkIron));
    mainTank.position.set(0.60 * S, L.deckBottomY - 0.18 * S, -0.50 * S);
    chassisPivot.add(mainTank);
    tankGeo.dispose();

    const auxTankGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0.03 * S], [0.12 * S, 0.08 * S],
        [0.12 * S, 0.54 * S], [0.10 * S, 0.59 * S], [0, 0.62 * S]
    ], 12);
    auxTankGeo.rotateX(Math.PI * 0.5);
    const auxTank = makeMesh('air_brake_cylinder', auxTankGeo, matFrame);
    auxTank.position.set(0.58 * S, L.deckBottomY - 0.16 * S, 0.62 * S);
    chassisPivot.add(auxTank);
    auxTankGeo.dispose();

    // Steel mounting straps & air brake pipe connecting tanks
    for (const tz of [-0.32 * S, 0.32 * S]) {
        makeStrutBetween(`tank_strap_${tz > 0 ? 'f' : 'r'}`, [0.60 * S, L.deckBottomY + 0.02 * S, tz], [0.60 * S, L.deckBottomY - 0.32 * S, tz], 0.022 * S, matBrightSteel, { parent: chassisPivot });
    }
    const pipeGeo = makeTaperedTube([
        [0.60 * S, L.deckBottomY - 0.18 * S, 0.46 * S],
        [0.44 * S, L.deckBottomY - 0.18 * S, 0.54 * S],
        [0.58 * S, L.deckBottomY - 0.16 * S, 0.66 * S]
    ], 0.018 * S, 10, 8);
    chassisPivot.add(makeMesh('air_brake_piping', pipeGeo, matBrightSteel));
    pipeGeo.dispose();

    // Recessed under-frame tool & chain locker on -X side with articulated openable door
    const lockerW = 0.42 * S;
    const lockerH = 0.32 * S;
    const lockerL = 0.96 * S;
    const lockerX = -0.78 * S;
    const lockerY = L.deckBottomY - lockerH * 0.5 + 0.02 * S;
    const lockerBox = markNamedPart(makeMesh('underframe_locker_box', makeRecessedPanel(lockerW, lockerH, lockerL, 0.036 * S, 0.24 * S, 0.010 * S, { upAxis: '-x' }), matDarkIron));
    lockerBox.position.set(lockerX, lockerY, 0);
    chassisPivot.add(lockerBox);

    // Interior rolled chain spool inside the recessed locker (visible when door opens)
    const chockGeo = makeRoundedBox(0.16 * S, 0.12 * S, 0.22 * S, 0.016 * S, 1, 2.4);
    const chockA = makeMesh('locker_wheel_chock_a', chockGeo, matBrass);
    chockA.position.set(lockerX + 0.04 * S, lockerY - 0.06 * S, -0.22 * S);
    const chockB = makeMesh('locker_wheel_chock_b', chockGeo, matBrass);
    chockB.position.set(lockerX + 0.04 * S, lockerY - 0.06 * S, 0.22 * S);
    chassisPivot.add(chockA, chockB);
    chockGeo.dispose();

    const lockerDoorPivot = markNamedPart(mountPivotAtLocal('toolbox_door_pivot', chassisPivot, [lockerX - lockerW * 0.5, lockerY - lockerH * 0.46, 0], {
        role: 'compartment_door', axes: ['z'], limitsDeg: { z: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const lockerDoorOff = makeOffsetGroup(lockerDoorPivot, 'toolbox_door_offset', { rot: [0, 0, openAmount * 1.45] });
    const doorPanel = makeMesh('toolbox_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, lockerH - 0.03 * S, lockerL - 0.04 * S, 0.008 * S, 1, 2.4)), matFrame);
    doorPanel.position.set(-0.018 * S, (lockerH - 0.03 * S) * 0.5, 0);
    const doorHandle = makeMesh('toolbox_door_handle', makeRoundedBox(0.032 * S, 0.035 * S, 0.18 * S, 0.008 * S, 1, 2.5), matBrightSteel);
    doorHandle.position.set(-0.044 * S, lockerH * 0.72, 0);
    lockerDoorOff.add(doorPanel, doorHandle);

    // ---- 6. Asymmetric Front-Right Handbrake Wheel & Rear Folding Loading Ramp ----
    const hbX = -0.68 * S;
    const hbZ = L.halfL + 0.06 * S;
    const hbMastTopY = L.deckTopY + 0.78 * S;
    makeStrutBetween('handbrake_mast', [hbX, L.deckBottomY, hbZ], [hbX, hbMastTopY, hbZ], 0.026 * S, matDarkIron, { parent: chassisPivot });
    const hbGearbox = makeMesh('handbrake_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.016 * S, 1, 2.4)), matDarkIron);
    hbGearbox.position.set(hbX, hbMastTopY - 0.06 * S, hbZ + 0.02 * S);
    chassisPivot.add(hbGearbox);

    const handbrakePivot = markNamedPart(mountPivotAtLocal('handbrake_wheel_pivot', chassisPivot, [hbX, hbMastTopY - 0.04 * S, hbZ + 0.12 * S], {
        role: 'handbrake_wheel', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const handbrakeOff = makeOffsetGroup(handbrakePivot, 'handbrake_wheel_offset', { rot: [0, 0, openAmount * Math.PI * 1.5] });
    const hbRimGeo = new THREE.TorusGeometry(L.rBrakeWheel, 0.022 * S, 8, 18);
    const hbRim = makeMesh('handbrake_wheel_rim', hbRimGeo, matBrass);
    const hbHub = makeMesh('handbrake_wheel_hub', makeRoundedBox(0.075 * S, 0.075 * S, 0.06 * S, 0.018 * S, 1, 2.4), matDarkIron);
    handbrakeOff.add(hbRim, hbHub);
    for (let sp = 0; sp < 4; sp++) {
        const ang = (sp * Math.PI) * 0.5;
        makeStrutBetween(`handbrake_spoke_${sp}`, [0, 0, 0], [Math.cos(ang) * L.rBrakeWheel, Math.sin(ang) * L.rBrakeWheel, 0], 0.014 * S, matBrass, { parent: handbrakeOff });
    }
    hbRimGeo.dispose();

    // Articulated Rear Loading / Crossover Bridge Plate (-Z end)
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_rear_pivot', chassisPivot, [0, L.deckTopY - 0.02 * S, -L.halfL + 0.02 * S], {
        role: 'loading_ramp', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const rampOff = makeOffsetGroup(rampPivot, 'ramp_rear_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const rampW = 1.38 * S;
    const rampL = 0.58 * S;
    const rampDeck = makeMesh('rear_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(rampW, rampL, 0.052 * S, 0.010 * S, 2, 2.4)), matDarkIron);
    rampDeck.position.set(0, rampL * 0.5, -0.026 * S);
    rampOff.add(rampDeck);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`rear_ramp_curb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, rampL - 0.04 * S, 0.078 * S, 0.010 * S, 1, 2.4), matFrame);
        curb.position.set(sgn * (rampW * 0.5 - 0.025 * S), rampL * 0.5, -0.04 * S);
        const knuckle = makeMesh(`rear_ramp_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.4), matBrightSteel);
        knuckle.position.set(sgn * (rampW * 0.36), 0, 0.01 * S);
        rampOff.add(curb, knuckle);
    }

    // ---- 7. Articulated Janney Knuckle Couplers & Air Brake Hoses (+Z and -Z) ----
    const knucklePts = [
        [-0.08 * S, -0.11 * S], [0.10 * S, -0.11 * S], [0.15 * S, -0.02 * S],
        [0.14 * S, 0.12 * S], [0.04 * S, 0.14 * S], [0.04 * S, 0.04 * S],
        [-0.02 * S, 0.02 * S], [-0.08 * S, 0.09 * S]
    ];
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knucklePts, 0.19 * S, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
    const pocketBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.28 * S, 0.018 * S, 1, 2.4));

    for (const [endTag, endSgn] of [['f', 1], ['r', -1]]) {
        const cY = L.deckBottomY - 0.04 * S;
        const pocket = makeMesh(`draft_pocket_${endTag}`, pocketBoxGeo, matDarkIron);
        pocket.position.set(0, cY, endSgn * (L.halfL + 0.02 * S));
        chassisPivot.add(pocket);

        const cPivot = markNamedPart(mountPivotAtLocal(`coupler_${endTag}_pivot`, chassisPivot, [0, cY, endSgn * (L.halfL + 0.06 * S)], {
            role: 'coupler_yaw', axes: ['y'], limitsDeg: { y: [-15, 15] }
        }));
        const shank = makeMesh(`coupler_shank_${endTag}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.32 * S, 0.014 * S, 1, 2.4), matDarkIron);
        shank.position.set(0, 0, endSgn * 0.14 * S);
        const head = makeMesh(`coupler_knuckle_${endTag}`, knuckleGeo, matDarkIron);
        head.position.set(0, 0, endSgn * 0.32 * S);
        if (endSgn < 0) head.rotation.y = Math.PI;
        cPivot.add(shank, head);

        // Air brake gladhand hose hanging beside coupler
        const hoseGeo = makeTaperedTube([
            [endSgn * 0.30 * S, cY + 0.04 * S, endSgn * (L.halfL + 0.04 * S)],
            [endSgn * 0.34 * S, cY - 0.18 * S, endSgn * (L.halfL + 0.14 * S)],
            [endSgn * 0.22 * S, cY - 0.30 * S, endSgn * (L.halfL + 0.24 * S)]
        ], 0.022 * S, 10, 8);
        chassisPivot.add(makeMesh(`air_hose_${endTag}`, hoseGeo, matHose));
        hoseGeo.dispose();

        // Corner stirrup steps below end sills
        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.halfW - 0.12 * S);
            const sz = endSgn * (L.halfL - 0.18 * S);
            makeStrutBetween(`stirrup_${endTag}_${sgn > 0 ? 'l' : 'r'}_a`, [sx, L.deckBottomY + 0.02 * S, sz - 0.12 * S], [sx, L.deckBottomY - 0.32 * S, sz - 0.12 * S], 0.014 * S, matDarkIron, { parent: chassisPivot });
            makeStrutBetween(`stirrup_${endTag}_${sgn > 0 ? 'l' : 'r'}_b`, [sx, L.deckBottomY + 0.02 * S, sz + 0.12 * S], [sx, L.deckBottomY - 0.32 * S, sz + 0.12 * S], 0.014 * S, matDarkIron, { parent: chassisPivot });
            makeStrutBetween(`stirrup_${endTag}_${sgn > 0 ? 'l' : 'r'}_bar`, [sx, L.deckBottomY - 0.32 * S, sz - 0.12 * S], [sx, L.deckBottomY - 0.32 * S, sz + 0.12 * S], 0.016 * S, matBrightSteel, { parent: chassisPivot });
        }
    }
    knuckleGeo.dispose();
    pocketBoxGeo.dispose();

    // ---- 8. Corner Amber Marker Lamps & Asymmetric Rear EOT Telemetry Beacon ----
    const shroudGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.11 * S, 0.010 * S, 1, 2.4);
    const lensGeo = makeRoundedBox(0.028 * S, 0.048 * S, 0.072 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (const endSgn of [-1, 1]) {
            const tag = `${endSgn > 0 ? 'f' : 'r'}_${sgn > 0 ? 'l' : 'r'}`;
            const shroud = makeMesh(`marker_shroud_${tag}`, shroudGeo, matDarkIron);
            shroud.position.set(sgn * (L.halfW + 0.016 * S), L.deckBottomY + L.sillH * 0.5, endSgn * (L.halfL - 0.24 * S));
            const lens = makeMesh(`marker_lens_${tag}`, lensGeo, matMarkerAmber, false);
            lens.position.set(sgn * (L.halfW + 0.036 * S), L.deckBottomY + L.sillH * 0.5, endSgn * (L.halfL - 0.24 * S));
            chassisPivot.add(shroud, lens);
        }
    }
    shroudGeo.dispose();
    lensGeo.dispose();

    const eotBox = markNamedPart(makeMesh('eot_telemetry_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.14 * S, 0.018 * S, 1, 2.4)), matDarkIron));
    eotBox.position.set(-0.56 * S, L.deckBottomY + L.sillH * 0.56, -L.halfL - 0.08 * S);
    const eotLens = makeMesh('eot_beacon_lens', makeRoundedBox(0.11 * S, 0.095 * S, 0.036 * S, 0.014 * S, 1, 2.6), matEotRed, false);
    eotLens.position.set(-0.56 * S, L.deckBottomY + L.sillH * 0.56, -L.halfL - 0.148 * S);
    chassisPivot.add(eotBox, eotLens);

    // ---- 9. Twin Swiveling Railway Bogies (Trucks) & 4 Flanged Steel Wheelsets ----
    // Single flanged rail wheel lathe profile (rotated around Z so local axle is X -> matches aoAxis: 'radial_x')
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.28],
        [L.rWheel, -L.wheelW * 0.22],
        [L.rWheel * 0.96, L.wheelW * 0.5],
        [L.rWheel * 0.72, L.wheelW * 0.5],
        [L.rWheel * 0.66, L.wheelW * 0.22],
        [L.rAxle * 1.45, L.wheelW * 0.22],
        [L.rAxle * 1.45, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ];
    const railWheelGeoL = makeLatheProfile(wheelProfile, 22);
    railWheelGeoL.rotateZ(-Math.PI * 0.5);
    const railWheelGeoR = makeLatheProfile(wheelProfile, 22);
    railWheelGeoR.rotateZ(Math.PI * 0.5);

    const axleGeo = makeLatheProfile([
        [0, -L.bogieFrameHalfW - 0.04 * S],
        [L.rAxle, -L.bogieFrameHalfW - 0.04 * S],
        [L.rAxle, L.bogieFrameHalfW + 0.04 * S],
        [0, L.bogieFrameHalfW + 0.04 * S]
    ], 12);
    axleGeo.rotateZ(Math.PI * 0.5);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bogieFrameHalfW * 2.04, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.4));
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, L.bogieAxleHalfSpan * 2.55, 0.024 * S, 2, 2.4));
    const journalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.22 * S, 0.020 * S, 1, 2.4));
    const springGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.04 * S], [0.060 * S, 0.07 * S],
        [0.072 * S, 0.11 * S], [0.060 * S, 0.14 * S], [0.072 * S, 0.18 * S],
        [0.068 * S, 0.21 * S], [0, 0.21 * S]
    ], 10);

    const bogiePivots = {};
    for (const [bTag, bZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bPivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.bogiePivotY, bZ], {
            role: 'bogie_swivel', axes: ['y'], limitsDeg: { y: [-18, 18] }
        }));
        bogiePivots[bTag] = bPivot;

        // Center bolster + kingpin pedestal bridging into chassis underframe
        const bolster = makeMesh(`bogie_bolster_${bTag}`, bolsterGeo, matDarkIron);
        bolster.position.set(0, -0.02 * S, 0);
        const kingpin = makeMesh(`bogie_kingpin_${bTag}`, makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 1, 2.4), matDarkIron);
        kingpin.position.set(0, 0.16 * S, 0);
        bPivot.add(bolster, kingpin);

        // Twin side frames, coil spring nests, and journal bearing boxes
        const wheelLocalY = L.rFlange - L.bogiePivotY;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sf = makeMesh(`bogie_sideframe_${bTag}_${sTag}`, sideFrameGeo, matDarkIron);
            sf.position.set(sgn * L.bogieFrameHalfW, wheelLocalY + 0.06 * S, 0);
            bPivot.add(sf);

            for (const spZ of [-0.09 * S, 0.09 * S]) {
                const spring = makeMesh(`bogie_spring_${bTag}_${sTag}_${spZ > 0 ? 'f' : 'r'}`, springGeo, matBrightSteel);
                spring.position.set(sgn * L.bogieFrameHalfW, wheelLocalY - 0.08 * S, spZ);
                bPivot.add(spring);
            }

            for (const aSgn of [-1, 1]) {
                const jb = makeMesh(`bogie_journal_${bTag}_${sTag}_${aSgn > 0 ? '1' : '2'}`, journalGeo, matFrame);
                jb.position.set(sgn * (L.bogieFrameHalfW + 0.04 * S), wheelLocalY, aSgn * L.bogieAxleHalfSpan);
                bPivot.add(jb);
            }
        }

        // 2 rolling flanged wheelsets per bogie
        for (const [wIdx, aSgn] of [[1, 1], [2, -1]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${bTag}${wIdx}_pivot`, bPivot, [0, wheelLocalY, aSgn * L.bogieAxleHalfSpan], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const axle = makeMesh(`rail_axle_${bTag}${wIdx}`, axleGeo, matDarkIron);
            const wheelL = makeMesh(`rail_wheel_${bTag}${wIdx}_l`, railWheelGeoL, matRailWheel);
            wheelL.position.set(L.railGaugeHalf, 0, 0);
            const wheelR = makeMesh(`rail_wheel_${bTag}${wIdx}_r`, railWheelGeoR, matRailWheel);
            wheelR.position.set(-L.railGaugeHalf, 0, 0);
            wPivot.add(axle, wheelL, wheelR);
        }
    }

    railWheelGeoL.dispose();
    railWheelGeoR.dispose();
    axleGeo.dispose();
    bolsterGeo.dispose();
    sideFrameGeo.dispose();
    journalGeo.dispose();
    springGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [hbX, L.deckTopY + 0.02 * S, L.halfL - 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    for (let i = 0; i < 3; i++) {
        const cz = (i - 1) * (deckUsableL * 0.30);
        addSocket(`cargo_slot_${i + 1}`, chassisPivot, [0, L.deckTopY + 0.01 * S, cz], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addCollider({
        name: 'col_flatbed_deck', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.deckBottomY + L.sillH * 0.5, 0],
        halfExtents: [L.halfW + 0.06 * S, L.sillH * 0.65, L.halfL + 0.10 * S]
    });
    addAutoCollider(bogiePivots.f, { name: 'col_bogie_f', type: 'box', parentNode: bogiePivots.f, layer: 'vehicle' });
    addAutoCollider(bogiePivots.r, { name: 'col_bogie_r', type: 'box', parentNode: bogiePivots.r, layer: 'vehicle' });
    if (L.hasBulkheads) {
        addCollider({
            name: 'col_bulkhead_f', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
            center: [0, L.deckTopY + L.bulkheadH * 0.5, L.halfL - 0.17 * S],
            halfExtents: [L.halfW, L.bulkheadH * 0.52, 0.12 * S]
        });
        addCollider({
            name: 'col_bulkhead_r', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
            center: [0, L.deckTopY + L.bulkheadH * 0.5, -L.halfL + 0.17 * S],
            halfExtents: [L.halfW, L.bulkheadH * 0.52, 0.12 * S]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}