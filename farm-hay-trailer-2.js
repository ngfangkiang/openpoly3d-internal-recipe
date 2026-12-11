// Asset: farm_hay_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Dual-axle agricultural hay trailer with wooden stake racks, articulated tailgate, tow hitch, and stacked hay bales.
export const meta = {
    id: 'farm_hay_trailer',
    name: 'Farm Hay Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towed_vehicle', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['vehicle', 'farm', 'trailer', 'hay', 'agricultural', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'tractor_green', 'weathered_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        hayLoad: { type: 'select', group: 'structure', default: 'full_stack', options: ['empty', 'half_load', 'full_stack'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Barn Red Full Load', values: { colorway: 'barn_red', accentColor: '', bedLength: 3.4, hayLoad: 'full_stack', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Bed', values: { colorway: 'weathered_timber', accentColor: '', bedLength: 2.8, hayLoad: 'empty', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Harvest Open', values: { colorway: 'tractor_green', accentColor: '', bedLength: 4.0, hayLoad: 'full_stack', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Dusk Lantern Run', values: { colorway: 'barn_red', accentColor: '#FF9E2C', bedLength: 3.4, hayLoad: 'half_load', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Tailgate Drop', values: { colorway: 'weathered_timber', accentColor: '#FFD166', bedLength: 3.1, hayLoad: 'full_stack', openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_tractor', 'wooden_barn_silo', 'stacked_hay_bales', 'rustic_farm_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'tractor_green', 'weathered_timber'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.8, 4.0, 3.4);
    const hayLoad = pick(options.hayLoad, ['empty', 'half_load', 'full_stack'], 'full_stack');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hayLoad, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { paint: '#B5383B', wood: '#9C6B3F', woodDark: '#6E4726', rim: '#E6C25A', iron: '#3A414A', brass: '#D4A24C', hay: '#DFB654', light: '#FF9E2C' },
        tractor_green: { paint: '#2F7A47', wood: '#A6784B', woodDark: '#734E2B', rim: '#E8C547', iron: '#363D45', brass: '#D4A24C', hay: '#E3BC5A', light: '#FFAE34' },
        weathered_timber: { paint: '#5C6B73', wood: '#8C6848', woodDark: '#5D432C', rim: '#C2CDD8', iron: '#383E46', brass: '#C99846', hay: '#D8AE4E', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const amberHex = resolveHex(accentColor, pal.light);

    const bedLenS = bedLength * S;
    const bedW = 1.88 * S;
    const rWheel = 0.39 * S;
    const tireW = 0.28 * S;
    const deckBottomY = rWheel * 2 + 0.08 * S;
    const deckThick = 0.06 * S;
    const deckTopY = deckBottomY + deckThick;
    const L = strictLayout({
        S,
        bedLen: bedLenS,
        bedHalfL: bedLenS * 0.5,
        bedW,
        bedHalfW: bedW * 0.5,
        rWheel,
        tireW,
        trackHalfW: 0.88 * S,
        frontAxleZ: bedLenS * 0.30,
        rearAxleZ: -bedLenS * 0.30,
        railX: 0.54 * S,
        railY: rWheel + 0.24 * S,
        deckBottomY,
        deckThick,
        deckTopY,
        rackH: 0.78 * S,
        headboardH: 1.06 * S,
        hitchLen: 1.08 * S
    });

    const matPaint = makeMat('mat_trailer_paint', 'primary_surface', { color: pal.paint, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.55 });
    const matWood = makeMat('mat_trailer_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_trailer_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_trailer_iron', 'metal_hardware', { color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matBrass = makeMat('mat_trailer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', { color: '#68707A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', { color: pal.iron, roughness: 0.42, metalness: 0.38, aoAxis: 'radial_x' });
    const matHay = makeMat('mat_hay_straw', 'cloth_accent', { color: pal.hay, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matTwine = makeMat('mat_hay_twine', 'secondary_trim', { color: '#7D5836', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF2CC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matAmber = makeMat('mat_amber_light', 'emissive_core', {
        color: amberHex, roughness: 0.14, metalness: 0.06,
        emissive: amberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.28, nightEmissive: amberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tail_light', 'emissive_core', {
        color: '#E63946', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalSmv = makeCanvasDecal('decal_smv_triangle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C92A2A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.88);
        ctx.lineTo(w * 0.08, h * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF7B00';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.77, h * 0.77);
        ctx.lineTo(w * 0.23, h * 0.77);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#2B1E16';
        ctx.lineWidth = w * 0.024;
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.06 });

    const decalFarmSign = makeCanvasDecal('decal_farm_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#F6EBCE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5B3A20';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#B5383B';
        ctx.lineWidth = 5;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#3B2314';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MEADOWBROOK', w * 0.5, h * 0.42, w - 84);
        ctx.fillStyle = '#8C2F2B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('HAY & HARVEST · EST. 1958', w * 0.5, h * 0.72, w - 92);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const ax = rHex(applied.accentColor, p.light);
        if (matByName.mat_trailer_paint) matByName.mat_trailer_paint.color.set(p.paint);
        if (matByName.mat_trailer_wood) matByName.mat_trailer_wood.color.set(p.wood);
        if (matByName.mat_trailer_wood_dark) matByName.mat_trailer_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_hay_straw) matByName.mat_hay_straw.color.set(p.hay);
        if (matByName.mat_amber_light) {
            matByName.mat_amber_light.color.set(ax);
            setDayEmissive(matByName.mat_amber_light, ax, 0.28);
            setNightEmissive(matByName.mat_amber_light, ax, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Main steel undercarriage rails & cross-members
    const mainRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, L.bedLen - 0.10 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, mainRailGeo, matIron);
        rail.position.set(sgn * L.railX, L.railY, 0);
        chassisPivot.add(rail);
    }
    mainRailGeo.dispose();

    const crossCount = 5;
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, 0.09 * S, 0.09 * S, 0.012 * S, 2, 2.5));
    for (let i = 0; i < crossCount; i++) {
        const t = i / (crossCount - 1);
        const z = -L.bedHalfL + 0.18 * S + t * (L.bedLen - 0.36 * S);
        const beam = makeMesh(`chassis_cross_${i}`, crossGeo, matIron);
        beam.position.set(0, L.deckBottomY - 0.055 * S, z);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    // Painted perimeter deck sill frame
    const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.13 * S, L.bedLen + 0.04 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const sill = makeMesh(`deck_sill_${sgn > 0 ? 'l' : 'r'}`, sideSillGeo, matPaint);
        sill.position.set(sgn * (L.bedHalfW - 0.04 * S), L.deckBottomY + 0.015 * S, 0);
        chassisPivot.add(sill);
    }
    sideSillGeo.dispose();

    const endSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.14 * S, 0.14 * S, 0.09 * S, 0.016 * S, 2, 2.5));
    const frontSill = makeMesh('deck_sill_front', endSillGeo, matPaint);
    frontSill.position.set(0, L.deckBottomY + 0.015 * S, L.bedHalfL - 0.02 * S);
    const rearSill = makeMesh('deck_sill_rear', endSillGeo, matPaint);
    rearSill.position.set(0, L.deckBottomY + 0.015 * S, -L.bedHalfL + 0.02 * S);
    chassisPivot.add(frontSill, rearSill);
    endSillGeo.dispose();

    // Rear steel bumper bar, tail lights & SMV decal
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.90, 0.11 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matIron);
    rearBumper.position.set(0, L.railY - 0.03 * S, -L.bedHalfL - 0.02 * S);
    chassisPivot.add(rearBumper);

    const smvPlate = makeMesh('smv_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matIron);
    smvPlate.position.set(0, L.railY - 0.03 * S, -L.bedHalfL - 0.075 * S);
    chassisPivot.add(smvPlate);
    mountSurfaceDecal('smv_decal', smvPlate, decalSmv, [0.27 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matIron);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.railY - 0.03 * S, -L.bedHalfL - 0.068 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.railY - 0.03 * S, -L.bedHalfL - 0.088 * S);
        chassisPivot.add(tlBezel, tlLens);

        for (const zSign of [-1, 1]) {
            const marker = makeMesh(`side_marker_${tag}_${zSign > 0 ? 'f' : 'r'}`, makeRoundedBox(0.024 * S, 0.048 * S, 0.11 * S, 0.008 * S, 1, 2.6), matAmber, false);
            marker.position.set(sgn * (L.bedHalfW + 0.008 * S), L.deckBottomY + 0.015 * S, zSign * (L.bedHalfL - 0.22 * S));
            chassisPivot.add(marker);
        }
    }

    // Wooden plank flatbed deck
    const plankCount = 7;
    const innerW = L.bedW - 0.18 * S;
    const plankW = innerW / plankCount - 0.012 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.deckThick, L.bedLen - 0.12 * S, 0.009 * S, 2, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const px = -innerW * 0.5 + (i + 0.5) * (innerW / plankCount);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckBottomY + L.deckThick * 0.5 + (rand() - 0.5) * 0.004 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Front wooden headboard rack
    const hbPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.headboardH, 0.075 * S, 0.012 * S, 2, 2.4));
    const hbSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.14 * S, 0.098 * S, 0.012 * S, 2, 2.5));
    const hbXList = [-L.bedHalfW + 0.08 * S, -L.bedHalfW * 0.34, L.bedHalfW * 0.34, L.bedHalfW - 0.08 * S];
    for (let i = 0; i < hbXList.length; i++) {
        const hx = hbXList[i];
        const post = makeMesh(`headboard_post_${i}`, hbPostGeo, matWoodDark);
        post.position.set(hx, L.deckTopY + L.headboardH * 0.5 - 0.02 * S, L.bedHalfL - 0.075 * S);
        const pocket = makeMesh(`headboard_pocket_${i}`, hbSocketGeo, matIron);
        pocket.position.set(hx, L.deckTopY + 0.045 * S, L.bedHalfL - 0.075 * S);
        chassisPivot.add(post, pocket);
    }
    hbPostGeo.dispose();
    hbSocketGeo.dispose();

    const hbSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, 0.14 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    for (let j = 0; j < 4; j++) {
        const sy = L.deckTopY + 0.16 * S + j * 0.24 * S;
        const slat = makeMesh(`headboard_slat_${j}`, hbSlatGeo, j === 3 ? matPaint : matWood);
        slat.position.set(0, sy, L.bedHalfL - 0.025 * S);
        chassisPivot.add(slat);
    }
    hbSlatGeo.dispose();

    // Slatted wooden side stake racks & farm estate plaque
    const sidePostCount = bedLength >= 3.6 ? 5 : 4;
    const sidePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rackH, 0.068 * S, 0.011 * S, 2, 2.4));
    const sidePocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.13 * S, 0.092 * S, 0.012 * S, 2, 2.5));
    const sideSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.13 * S, L.bedLen - 0.20 * S, 0.008 * S, 2, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < sidePostCount; i++) {
            const t = i / (sidePostCount - 1);
            const pz = -L.bedHalfL + 0.22 * S + t * (L.bedLen - 0.44 * S);
            const post = makeMesh(`side_post_${tag}_${i}`, sidePostGeo, matWoodDark);
            post.position.set(sgn * (L.bedHalfW - 0.075 * S), L.deckTopY + L.rackH * 0.5 - 0.02 * S, pz);
            const pocket = makeMesh(`side_pocket_${tag}_${i}`, sidePocketGeo, matIron);
            pocket.position.set(sgn * (L.bedHalfW - 0.075 * S), L.deckTopY + 0.04 * S, pz);
            chassisPivot.add(post, pocket);
        }
        for (let j = 0; j < 3; j++) {
            const sy = L.deckTopY + 0.18 * S + j * 0.24 * S;
            const slat = makeMesh(`side_slat_${tag}_${j}`, sideSlatGeo, j === 2 ? matPaint : matWood);
            slat.position.set(sgn * (L.bedHalfW - 0.022 * S), sy, 0);
            chassisPivot.add(slat);
        }
        const plaque = makeMesh(`farm_plaque_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.28 * S, 0.68 * S, 0.007 * S, 1, 2.5)), matWoodDark);
        plaque.position.set(sgn * (L.bedHalfW + 0.006 * S), L.deckTopY + 0.42 * S, 0);
        chassisPivot.add(plaque);
        mountSurfaceDecal(`farm_plaque_decal_${tag}`, plaque, decalFarmSign, [0.62 * S, 0.24 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto' });
    }
    sidePostGeo.dispose();
    sidePocketGeo.dispose();
    sideSlatGeo.dispose();

    // Articulated rear tailgate (hinged at -Z deck edge, opens backward/downward around -X)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.deckTopY, -L.bedHalfL + 0.03 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const tgStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rackH - 0.04 * S, 0.062 * S, 0.011 * S, 2, 2.5));
    const tgHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.07 * S, 0.09 * S, 0.014 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`tailgate_stile_${tag}`, tgStileGeo, matWoodDark);
        stile.position.set(sgn * (L.bedHalfW - 0.16 * S), (L.rackH - 0.04 * S) * 0.5, 0);
        const hinge = makeMesh(`tailgate_hinge_${tag}`, tgHingeGeo, matIron);
        hinge.position.set(sgn * (L.bedHalfW - 0.16 * S), 0.01 * S, 0);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.055 * S, 0.085 * S, 0.075 * S, 0.01 * S, 1, 2.5), matBrass);
        latch.position.set(sgn * (L.bedHalfW - 0.12 * S), L.rackH - 0.12 * S, -0.02 * S);
        tailgateOffset.add(stile, hinge, latch);
    }
    tgStileGeo.dispose();
    tgHingeGeo.dispose();

    const tgSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.22 * S, 0.13 * S, 0.034 * S, 0.008 * S, 2, 2.5));
    for (let j = 0; j < 3; j++) {
        const slat = makeMesh(`tailgate_slat_${j}`, tgSlatGeo, j === 2 ? matPaint : matWood);
        slat.position.set(0, 0.15 * S + j * 0.24 * S, -0.025 * S);
        tailgateOffset.add(slat);
    }
    tgSlatGeo.dispose();

    // Articulated front A-frame tow hitch & folding crank jack
    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.railY, L.bedHalfL - 0.14 * S], {
        role: 'tow_hitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-16, 20], y: [-35, 35] }
    }));
    const hitchTipZ = L.hitchLen;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hitch_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.railX, 0, -0.06 * S], [sgn * 0.04 * S, -0.08 * S, hitchTipZ - 0.08 * S], 0.048 * S, matIron, { parent: hitchPivot, embed: 0.02 * S });
    }
    const hitchCross = makeMesh('hitch_cross_brace', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.075 * S, 0.012 * S, 2, 2.5)), matIron);
    hitchCross.position.set(0, -0.035 * S, hitchTipZ * 0.44);
    const hitchCollar = makeMesh('hitch_coupler_block', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.10 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matPaint);
    hitchCollar.position.set(0, -0.08 * S, hitchTipZ - 0.06 * S);
    const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.022 * S, 8, 16);
    ringGeo.rotateX(Math.PI * 0.5);
    const hitchRing = makeMesh('hitch_lunette_ring', ringGeo, matIron);
    hitchRing.position.set(0, -0.08 * S, hitchTipZ + 0.07 * S);
    ringGeo.dispose();
    hitchPivot.add(hitchCross, hitchCollar, hitchRing);

    // Folding crank jack stand on tow tongue
    const jackDropY = -0.18 * S - openAmount * 0.22 * S;
    const jackTube = makeMesh('hitch_jack_tube', makeRoundedBox(0.068 * S, 0.34 * S, 0.068 * S, 0.012 * S, 2, 2.5), matIron);
    jackTube.position.set(0.14 * S, 0.04 * S, hitchTipZ * 0.56);
    const jackLeg = makeMesh('hitch_jack_leg', makeRoundedBox(0.046 * S, 0.32 * S, 0.046 * S, 0.008 * S, 1, 2.5), matBrass);
    jackLeg.position.set(0.14 * S, jackDropY, hitchTipZ * 0.56);
    const jackFoot = makeMesh('hitch_jack_foot', makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.5), matIron);
    jackFoot.position.set(0.14 * S, jackDropY - 0.15 * S, hitchTipZ * 0.56);
    const jackCrank = makeMesh('hitch_jack_crank', makeRoundedBox(0.12 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBrass);
    jackCrank.position.set(0.20 * S, 0.22 * S, hitchTipZ * 0.56);
    hitchPivot.add(jackTube, jackLeg, jackFoot, jackCrank);

    // Dual axles, leaf springs, mudguard fenders & 4 rolling wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springPts = [
                [sgn * L.railX, L.railY - 0.05 * S, zPos - 0.34 * S],
                [sgn * L.railX, L.rWheel + 0.06 * S, zPos],
                [sgn * L.railX, L.railY - 0.05 * S, zPos + 0.34 * S]
            ];
            const leafGeo = makeTaperedTube(springPts, [0.022 * S, 0.032 * S, 0.022 * S], { tubularSeg: 10, radialSeg: 6, profile: 'rect', aspect: 0.55 });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${side}`, leafGeo, matIron));
            leafGeo.dispose();

            const flare = makeMesh(`mudguard_fender_${axleTag}${side}`, flareGeo, matPaint);
            flare.position.set(sgn * (L.trackHalfW + 0.02 * S), L.rWheel, zPos);
            chassisPivot.add(flare);
            makeStrutBetween(`fender_stay_${axleTag}${side}`, [sgn * L.railX, L.railY, zPos], [sgn * (L.trackHalfW - 0.04 * S), L.rWheel + L.rWheel * 0.85, zPos], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Hero asymmetry 1 (+X front-left): Hanging brass storm lantern on iron hook
    const lanternPostX = L.bedHalfW - 0.04 * S;
    const lanternTopY = L.deckTopY + L.headboardH - 0.08 * S;
    const lanternZ = L.bedHalfL - 0.06 * S;
    makeStrutBetween('lantern_bracket', [lanternPostX - 0.04 * S, lanternTopY, lanternZ], [lanternPostX + 0.19 * S, lanternTopY + 0.05 * S, lanternZ + 0.06 * S], 0.016 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
    const lX = lanternPostX + 0.18 * S;
    const lY = lanternTopY - 0.11 * S;
    const lZ = lanternZ + 0.06 * S;
    const lCapGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.072 * S, 0.05 * S], [0.03 * S, 0.085 * S], [0, 0.095 * S]], 10);
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lX, lY + 0.06 * S, lZ);
    lCapGeo.dispose();
    const lBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0.008 * S], [0.078 * S, 0.048 * S], [0.056 * S, 0.062 * S], [0, 0.062 * S]], 10);
    const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lBase.position.set(lX, lY - 0.095 * S, lZ);
    lBaseGeo.dispose();
    const lGlobeGeo = makeLatheProfile([[0, 0], [0.050 * S, 0.005 * S], [0.062 * S, 0.055 * S], [0.052 * S, 0.105 * S], [0, 0.11 * S]], 10);
    const lGlobe = makeMesh('lantern_globe', lGlobeGeo, matGlass, false);
    lGlobe.position.set(lX, lY - 0.042 * S, lZ);
    lGlobeGeo.dispose();
    const lFlame = makeMesh('lantern_flame', makeRoundedBox(0.036 * S, 0.058 * S, 0.036 * S, 0.014 * S, 1, 2.5), matAmber, false);
    lFlame.position.set(lX, lY + 0.008 * S, lZ);
    chassisPivot.add(lCap, lBase, lGlobe, lFlame);

    // Hero asymmetry 2 (-X right side): Under-bed steel utility toolbox
    const tbX = -L.railX - 0.18 * S;
    const tbY = L.railY - 0.04 * S;
    const toolbox = makeMesh('side_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.56 * S, 0.02 * S, 2, 2.5)), matPaint);
    toolbox.position.set(tbX, tbY, 0);
    const tbLid = makeMesh('side_toolbox_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.045 * S, 0.58 * S, 0.014 * S, 2, 2.5)), matIron);
    tbLid.position.set(tbX, tbY + 0.125 * S, 0);
    const tbClasp = makeMesh('side_toolbox_clasp', makeRoundedBox(0.03 * S, 0.07 * S, 0.09 * S, 0.006 * S, 1, 2.5), matBrass);
    tbClasp.position.set(tbX - 0.165 * S, tbY + 0.08 * S, 0);
    chassisPivot.add(toolbox, tbLid, tbClasp);
    makeStrutBetween('toolbox_strap_f', [-L.railX, L.railY, 0.18 * S], [tbX, tbY + 0.08 * S, 0.18 * S], 0.018 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('toolbox_strap_r', [-L.railX, L.railY, -0.18 * S], [tbX, tbY + 0.08 * S, -0.18 * S], 0.018 * S, matIron, { parent: chassisPivot });

    // Cargo: Stacked rectangular hay bales with twine bands, tie-down ropes & pitchfork
    if (hayLoad !== 'empty') {
        const baleW = 0.68 * S;
        const baleH = 0.44 * S;
        const baleD = 0.86 * S;
        const baleGeo = bakeConvexEdgeHighlight(makeRoundedBox(baleW, baleH, baleD, 0.065 * S, 2, 2.35));
        const twineGeo = makeRoundedBox(baleW + 0.018 * S, baleH + 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        const rows = bedLength >= 3.6 ? 4 : 3;
        const rowSpan = (rows - 1) * (baleD + 0.04 * S);
        let baleIdx = 0;

        const addBale = (bx, by, bz, yaw, tilt) => {
            const grp = new THREE.Group();
            grp.name = `hay_bale_${baleIdx++}`;
            grp.position.set(bx, by, bz);
            grp.rotation.set(tilt, yaw, (rand() - 0.5) * 0.03);
            grp.add(makeMesh(`${grp.name}_body`, baleGeo, matHay));
            for (const tz of [-baleD * 0.26, baleD * 0.26]) {
                const band = makeMesh(`${grp.name}_twine_${tz > 0 ? 'f' : 'r'}`, twineGeo, matTwine);
                band.position.z = tz;
                grp.add(band);
            }
            chassisPivot.add(grp);
        };

        // Tier 1 (bottom deck layer)
        const tier1Rows = hayLoad === 'half_load' ? Math.max(2, rows - 1) : rows;
        for (let r = 0; r < tier1Rows; r++) {
            const bz = L.bedHalfL - 0.56 * S - r * (baleD + 0.03 * S);
            for (const sgn of [-1, 1]) {
                addBale(sgn * (baleW * 0.54), L.deckTopY + baleH * 0.5 - 0.008 * S, bz, (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.02);
            }
        }

        if (hayLoad === 'half_load') {
            addBale(0.08 * S, L.deckTopY + baleH * 1.46, L.bedHalfL - 0.85 * S, 0.14, 0.02);
        } else {
            // Tier 2 (middle pyramid layer)
            const tier2Rows = Math.max(2, rows - 1);
            for (let r = 0; r < tier2Rows; r++) {
                const bz = L.bedHalfL - 0.82 * S - r * (baleD + 0.04 * S);
                for (const sgn of [-1, 1]) {
                    addBale(sgn * (baleW * 0.44), L.deckTopY + baleH * 1.46, bz, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.025);
                }
            }
            // Tier 3 (crowning ridge bales)
            const crownCount = rows >= 4 ? 2 : 1;
            for (let c = 0; c < crownCount; c++) {
                const bz = crownCount === 1 ? 0.08 * S : 0.48 * S - c * (baleD + 0.08 * S);
                addBale((rand() - 0.5) * 0.08 * S, L.deckTopY + baleH * 2.40, bz, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.03);
            }

            // Taut tie-down ropes arched across the full hay stack
            const topY = L.deckTopY + baleH * 2.88;
            for (const rz of [-rowSpan * 0.25, rowSpan * 0.25]) {
                const ropePts = [
                    [-L.bedHalfW + 0.02 * S, L.deckBottomY + 0.04 * S, rz],
                    [-L.bedHalfW - 0.02 * S, L.deckTopY + baleH * 1.35, rz],
                    [-0.42 * S, topY, rz],
                    [0.42 * S, topY, rz],
                    [L.bedHalfW + 0.02 * S, L.deckTopY + baleH * 1.35, rz],
                    [L.bedHalfW - 0.02 * S, L.deckBottomY + 0.04 * S, rz]
                ];
                const ropeGeo = makeTaperedTube(ropePts, 0.018 * S, { tubularSeg: 18, radialSeg: 6, profile: 'round' });
                chassisPivot.add(makeMesh(`tiedown_rope_${rz > 0 ? 'f' : 'r'}`, ropeGeo, matTwine));
                ropeGeo.dispose();
            }
        }
        baleGeo.dispose();
        twineGeo.dispose();

        // Wooden-handled 3-tine steel pitchfork tucked along the right-hand rack
        const pfGroup = new THREE.Group();
        pfGroup.name = 'farm_pitchfork';
        pfGroup.position.set(-L.bedHalfW - 0.035 * S, L.deckTopY + 0.52 * S, 0.12 * S);
        pfGroup.rotation.set(0.32, 0, 0.06);
        makeStrutBetween('pitchfork_handle', [0, 0, -0.58 * S], [0, 0, 0.62 * S], 0.020 * S, matWood, { parent: pfGroup });
        const pfHead = makeMesh('pitchfork_crossbar', makeRoundedBox(0.032 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.5), matIron);
        pfHead.position.set(0, 0, 0.64 * S);
        pfGroup.add(pfHead);
        for (const ty of [-0.095 * S, 0, 0.095 * S]) {
            const tinePts = [[0, ty, 0.64 * S], [-0.025 * S, ty, 0.80 * S], [-0.055 * S, ty, 0.96 * S]];
            const tineGeo = makeTaperedTube(tinePts, [0.011 * S, 0.009 * S, 0.004 * S], { tubularSeg: 8, radialSeg: 5 });
            pfGroup.add(makeMesh(`pitchfork_tine_${ty > 0 ? 't' : ty < 0 ? 'b' : 'm'}`, tineGeo, matIron));
            tineGeo.dispose();
        }
        chassisPivot.add(pfGroup);
    }

    // Sockets & analytical colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.10 * S, L.bedHalfL - 0.36 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckTopY + 0.02 * S, L.bedHalfL * 0.35], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckTopY + 0.02 * S, -L.bedHalfL * 0.35], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hitchPivot, { name: 'col_tow_hitch', type: 'box', parentNode: hitchPivot, layer: 'vehicle' });
    addAutoCollider(tailgatePivot, { name: 'col_tailgate', type: 'box', parentNode: tailgatePivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}