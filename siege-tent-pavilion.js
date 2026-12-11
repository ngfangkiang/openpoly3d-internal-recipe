// Asset: siege_tent_pavilion | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval siege command pavilion with recessed entry alcove, parted curtains, guy-ropes, skinned pennant, and optional war camp gear.
// Rig: static_diorama | Anchors: front_entry, roof_mount, wall_mount

export const meta = {
    id: 'siege_tent_pavilion',
    name: 'Siege Tent Pavilion',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'skinned_banners'],
    sceneTags: ['building', 'tent', 'pavilion', 'siege', 'medieval', 'camp', 'command', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_cobalt', 'iron_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_spire', options: ['tiered_spire', 'ridge_canopy'] },
        hasWarCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Command Pavilion',
            values: { colorway: 'crimson_gold', accentColor: '', pavilionWidth: 4.2, roofStyle: 'tiered_spire', hasWarCampGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Outpost Tent',
            values: { colorway: 'crimson_gold', accentColor: '', pavilionWidth: 3.6, roofStyle: 'ridge_canopy', hasWarCampGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Marquee',
            values: { colorway: 'royal_cobalt', accentColor: '', pavilionWidth: 4.8, roofStyle: 'tiered_spire', hasWarCampGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Camp',
            values: { colorway: 'iron_emerald', accentColor: '#FF9E2C', pavilionWidth: 4.2, roofStyle: 'ridge_canopy', hasWarCampGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Siege Spire',
            values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', pavilionWidth: 4.5, roofStyle: 'tiered_spire', hasWarCampGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_trebuchet_engine', 'medieval_weapon_rack', 'medieval_camp_brazier', 'armored_knight_commander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_cobalt', 'iron_emerald'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionWidth = clamp(options.pavilionWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['tiered_spire', 'ridge_canopy'], 'tiered_spire');
    const hasWarCampGear = options.hasWarCampGear !== undefined ? Boolean(options.hasWarCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionWidth, roofStyle, hasWarCampGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { canvas: '#B63442', cream: '#EFE4CE', timber: '#6E4726', earth: '#6D655A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
        royal_cobalt: { canvas: '#2B5CA8', cream: '#F0E9D8', timber: '#5E3D22', earth: '#69665E', brass: '#DCAD52', leather: '#4D321E', glow: '#FFAE38' },
        iron_emerald: { canvas: '#2D6B4F', cream: '#EAE2CE', timber: '#573920', earth: '#5F635B', brass: '#C99B48', leather: '#4A311D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (pavilionWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        deckW: (pavilionWidth + 0.34) * S,
        deckH: 0.11 * S,
        deckD: 3.55 * S,
        tentW: pavilionWidth * S,
        tentH: 2.02 * S,
        tentD: 3.12 * S,
        roofW: (pavilionWidth + 0.78) * S,
        roofD: 3.92 * S,
        pitchH: 1.72 * S,
        spireH: 2.05 * S,
        roofThick: 0.14 * S,
        roofSag: 0.12 * S,
        alcoveW: 1.38 * S,
        alcoveH: 1.74 * S,
        alcoveD: 0.34 * S,
        rPole: 0.068 * S,
        rStake: 0.042 * S,
        rRope: 0.016 * S,
        rFinial: 0.12 * S
    });

    const matCanvas = makeMat('mat_tent_canvas_primary', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matCream = makeMat('mat_tent_canvas_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBanner = makeMat('mat_tent_banner_cloth', 'cloth_accent', {
        color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02
    });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
    });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', {
        color: '#B89B6E', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matDarkInterior = makeMat('mat_tent_interior_shadow', 'secondary_trim', {
        color: '#2B221D', roughness: 0.92, metalness: 0.02
    });
    const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas_primary) matByName.mat_tent_canvas_primary.color.set(p.canvas);
        if (matByName.mat_tent_canvas_cream) matByName.mat_tent_canvas_cream.color.set(p.cream);
        if (matByName.mat_tent_banner_cloth) matByName.mat_tent_banner_cloth.color.set(p.canvas);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
        if (matByName.mat_tent_lantern_glow) {
            matByName.mat_tent_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Plinth & Stepped Timber Floor Deck
    const plinth = markNamedPart(makeMesh('pavilion_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.02 * S;
    const deckMesh = markNamedPart(makeMesh('pavilion_timber_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matTimber));
    deckMesh.position.set(0, deckBaseY + L.deckH * 0.5, -0.08 * S);
    animGroup.add(deckMesh);

    const wallBaseY = deckBaseY + L.deckH - 0.02 * S;
    const tentCenterZ = -0.08 * S;

    // 2. Main Tapered Pavilion Walls + Alternating Canvas Trim Panels
    const tentBody = markNamedPart(makeMesh('pavilion_canvas_walls', makeRoundedBox(L.tentW, L.tentH, L.tentD, 0.14 * S, 2, 2.4, 0.94), matCream));
    tentBody.position.set(0, wallBaseY + L.tentH * 0.5, tentCenterZ);
    animGroup.add(tentBody);

    const mudSkirt = makeMesh('pavilion_mud_skirt', makeRoundedBox(L.tentW + 0.09 * S, 0.34 * S, L.tentD + 0.09 * S, 0.06 * S, 2, 2.45), matLeather);
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, tentCenterZ);
    animGroup.add(mudSkirt);

    // Side & rear alternating crimson/cobalt canvas wall panels
    const sidePanelGeo = makeRoundedBox(0.06 * S, L.tentH - 0.36 * S, L.tentD * 0.24, 0.02 * S, 1, 2.5);
    const sideSlopeX = Math.atan2(L.tentW * 0.5 * 0.06, L.tentH);
    const midWallY = wallBaseY + 0.28 * S + (L.tentH - 0.36 * S) * 0.5;
    const taperMid = 1 - 0.06 * ((midWallY - wallBaseY) / L.tentH);
    for (const sx of [-1, 1]) {
        for (const [pi, oz] of [-0.28, 0.28].entries()) {
            const sp = makeMesh(`pavilion_side_stripe_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, sidePanelGeo, matCanvas);
            sp.position.set(sx * (L.tentW * 0.5 * taperMid + 0.015 * S), midWallY, tentCenterZ + oz * L.tentD);
            sp.rotation.z = sx * sideSlopeX;
            animGroup.add(sp);
        }
    }
    sidePanelGeo.dispose();

    const rearPanelGeo = makeRoundedBox(L.tentW * 0.24, L.tentH - 0.36 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    const sideSlopeZ = Math.atan2(L.tentD * 0.5 * 0.06, L.tentH);
    for (const [ri, ox] of [-0.27, 0.27].entries()) {
        const rp = makeMesh(`pavilion_rear_stripe_${ri + 1}`, rearPanelGeo, matCanvas);
        rp.position.set(ox * L.tentW, midWallY, tentCenterZ - (L.tentD * 0.5 * taperMid + 0.015 * S));
        rp.rotation.x = sideSlopeZ;
        animGroup.add(rp);
    }
    rearPanelGeo.dispose();

    // 4 Corner Timber Posts + Brass Collars
    const cornerPoleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.14 * S], [L.rPole * 0.92, L.tentH + 0.08 * S], [0, L.tentH + 0.12 * S]
    ], lodSeg(10, 8));
    const brassBandGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rPole * 1.18, -0.04 * S], [L.rPole * 1.18, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.tentW * 0.48);
            const pz = tentCenterZ + sz * (L.tentD * 0.48);
            const post = makeMesh(`pavilion_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPoleGeo, matTimber);
            post.position.set(px, wallBaseY - 0.02 * S, pz);
            animGroup.add(post);

            const collar = makeMesh(`pavilion_post_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, brassBandGeo, matBrass);
            collar.position.set(px, wallBaseY + L.tentH * 0.86, pz);
            animGroup.add(collar);
        }
    }
    cornerPoleGeo.dispose();
    brassBandGeo.dispose();

    // 3. Eaves Scalloped Valance Skirt
    const roofBaseY = wallBaseY + L.tentH - 0.04 * S;
    const valanceH = 0.28 * S;
    const valanceFrontGeo = makeRoundedBox(L.tentW * 0.26, valanceH, 0.07 * S, 0.022 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        for (const [vi, ox] of [-0.36, 0, 0.36].entries()) {
            const vMat = vi % 2 === 0 ? matCanvas : matCream;
            const vm = makeMesh(`pavilion_valance_z_${sz > 0 ? 'f' : 'b'}_${vi + 1}`, valanceFrontGeo, vMat);
            vm.position.set(ox * L.tentW, roofBaseY - valanceH * 0.36, tentCenterZ + sz * (L.tentD * 0.5 + 0.07 * S));
            animGroup.add(vm);
        }
    }
    valanceFrontGeo.dispose();

    const valanceSideGeo = makeRoundedBox(0.07 * S, valanceH, L.tentD * 0.27, 0.022 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const [vi, oz] of [-0.34, 0, 0.34].entries()) {
            const vMat = vi % 2 === 0 ? matCanvas : matCream;
            const vm = makeMesh(`pavilion_valance_x_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, valanceSideGeo, vMat);
            vm.position.set(sx * (L.tentW * 0.5 + 0.07 * S), roofBaseY - valanceH * 0.36, tentCenterZ + oz * L.tentD);
            animGroup.add(vm);
        }
    }
    valanceSideGeo.dispose();

    // 4. Roof System (Structural Knob: 'tiered_spire' vs 'ridge_canopy')
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.72, 0.02 * S], [L.rFinial * 0.42, 0.14 * S],
        [L.rFinial * 0.95, 0.28 * S], [L.rFinial * 0.92, 0.40 * S],
        [L.rFinial * 0.32, 0.54 * S], [L.rFinial * 0.12, 0.76 * S], [0, 0.88 * S]
    ], lodSeg(12, 8));

    let peakY = roofBaseY + L.pitchH;

    if (roofStyle === 'tiered_spire') {
        const lowerCanopyGeo = makeLatheProfile([
            [0, 0.04 * S],
            [1.06, -0.08 * S],
            [0.98, 0.10 * S],
            [0.72, L.spireH * 0.38],
            [0.44, L.spireH * 0.68],
            [0, L.spireH * 0.74]
        ], lodSeg(8, 8), [L.tentW * 0.56, 1, L.tentD * 0.56]);
        const lowerCanopy = markNamedPart(makeMesh('pavilion_spire_lower_canopy', lowerCanopyGeo, matCanvas));
        lowerCanopy.position.set(0, roofBaseY, tentCenterZ);
        lowerCanopy.rotation.y = Math.PI / 8;
        animGroup.add(lowerCanopy);

        const crownBeltGeo = makeLatheProfile([
            [0, 0], [1.02, 0], [0.96, 0.16 * S], [0, 0.18 * S]
        ], lodSeg(8, 8), [L.tentW * 0.28, 1, L.tentD * 0.28]);
        const crownBelt = makeMesh('pavilion_spire_crown_belt', crownBeltGeo, matBrass);
        crownBelt.position.set(0, roofBaseY + L.spireH * 0.58, tentCenterZ);
        crownBelt.rotation.y = Math.PI / 8;
        animGroup.add(crownBelt);

        const upperCapGeo = makeLatheProfile([
            [0, 0], [1.0, 0], [0.68, L.spireH * 0.20], [0.28, L.spireH * 0.40], [0, L.spireH * 0.48]
        ], lodSeg(8, 8), [L.tentW * 0.29, 1, L.tentD * 0.29]);
        const upperCap = markNamedPart(makeMesh('pavilion_spire_upper_cap', upperCapGeo, matCream));
        upperCap.position.set(0, roofBaseY + L.spireH * 0.62, tentCenterZ);
        upperCap.rotation.y = Math.PI / 8;
        animGroup.add(upperCap);

        peakY = roofBaseY + L.spireH * 1.08;
        const finial = markNamedPart(makeMesh('pavilion_spire_finial', finialGeo, matBrass));
        finial.position.set(0, peakY - 0.04 * S, tentCenterZ);
        animGroup.add(finial);
    } else {
        const roofMesh = markNamedPart(makeMesh('pavilion_ridge_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
        roofMesh.position.set(0, roofBaseY, tentCenterZ);
        animGroup.add(roofMesh);

        const ridgePole = makeMesh('pavilion_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgePole.position.set(0, roofBaseY + L.pitchH + 0.05 * S, tentCenterZ);
        animGroup.add(ridgePole);

        const gHalfD = L.tentD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.tentW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`pavilion_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCream);
            g.position.set(sgn * (L.tentW * 0.45), roofBaseY, tentCenterZ);
            animGroup.add(g);

            const endFinial = makeMesh(`pavilion_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            endFinial.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.04 * S, tentCenterZ);
            endFinial.scale.set(0.75, 0.75, 0.75);
            animGroup.add(endFinial);
        }
        gableGeo.dispose();

        peakY = roofBaseY + L.pitchH + 0.12 * S;
        const centerFinial = markNamedPart(makeMesh('pavilion_center_finial', finialGeo, matBrass));
        centerFinial.position.set(0, peakY - 0.04 * S, tentCenterZ);
        animGroup.add(centerFinial);
    }
    finialGeo.dispose();

    // Skinned Roof Pennant Flag (flag_* contract for static_diorama)
    const flagPivot = mountPivotAtLocal('flag_pennant_pivot', animGroup, [0, peakY + 0.56 * S, tentCenterZ], {
        role: 'flag_wind', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-45, 45] }, idleMotion: { swayAmpDeg: 10, swayHz: 0.85 }
    });
    const pennantGeo = makeSubdividedSheet(0.96 * S, 0.34 * S, 0.018 * S, {
        segX: 10, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
        pleatAmp: 0.028 * S, pleatCount: 2, centered: false
    });
    pennantGeo.translate(0.48 * S, 0, 0);
    const pennantRig = bindAutoSkinByAxis('pavilion_roof_pennant', pennantGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag_pennant', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
    });
    if (pennantRig && pennantRig.mesh) pennantRig.mesh.receiveShadow = false;

    // 5. Recessed Front Entry Alcove (+Z), Parted Curtains & Spear-Pole Awning
    const frontWallZ = tentCenterZ + L.tentD * 0.5;
    const alcoveFrame = markNamedPart(makeMesh('pavilion_entry_alcove', makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.11 * S, 0.24 * S, 0.024 * S), matTimber));
    alcoveFrame.position.set(0, wallBaseY + L.alcoveH * 0.5, frontWallZ + 0.04 * S);
    animGroup.add(alcoveFrame);

    const interiorBack = makeMesh('pavilion_entry_interior', makeRoundedBox(L.alcoveW - 0.24 * S, L.alcoveH - 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.5), matDarkInterior);
    interiorBack.position.set(0, wallBaseY + L.alcoveH * 0.5, frontWallZ - 0.06 * S);
    animGroup.add(interiorBack);

    // Warm interior command lantern visible inside recessed alcove
    const innerLanternCore = makeMesh('pavilion_inner_lantern', makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.04 * S, 2, 2.4), matGlow, false);
    innerLanternCore.position.set(0, wallBaseY + L.alcoveH - 0.34 * S, frontWallZ - 0.01 * S);
    animGroup.add(innerLanternCore);
    makeStrutBetween('pavilion_inner_chain', [0, wallBaseY + L.alcoveH - 0.08 * S, frontWallZ - 0.01 * S], [0, wallBaseY + L.alcoveH - 0.22 * S, frontWallZ - 0.01 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    // Parted, Tied-Back Canvas Entrance Curtains
    for (const sgn of [-1, 1]) {
        const curtainPts = [
            [sgn * (L.alcoveW * 0.14), wallBaseY + L.alcoveH - 0.08 * S, frontWallZ + 0.14 * S],
            [sgn * (L.alcoveW * 0.36), wallBaseY + L.alcoveH * 0.68, frontWallZ + 0.19 * S],
            [sgn * (L.alcoveW * 0.48), wallBaseY + L.alcoveH * 0.44, frontWallZ + 0.20 * S],
            [sgn * (L.alcoveW * 0.44), wallBaseY + 0.06 * S, frontWallZ + 0.17 * S]
        ];
        const curtainGeo = makeTaperedTube(curtainPts, [0.10 * S, 0.12 * S, 0.08 * S, 0.13 * S], lodSeg(12, 8), lodSeg(8, 6), {
            profile: 'ribbon', aspect: 0.55, capEnds: true
        });
        const curtain = markNamedPart(makeMesh(`pavilion_curtain_${sgn > 0 ? 'l' : 'r'}`, curtainGeo, matCanvas));
        animGroup.add(curtain);

        const tieBand = makeMesh(`pavilion_curtain_tie_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.15 * S, 0.02 * S, 1, 2.4), matBrass);
        tieBand.position.set(sgn * (L.alcoveW * 0.48), wallBaseY + L.alcoveH * 0.44, frontWallZ + 0.20 * S);
        animGroup.add(tieBand);
    }

    // Front Entry Awning + Twin Spear Poles + Heraldic Lintel Plaque
    const awningZ = frontWallZ + 0.56 * S;
    const awningCanopy = markNamedPart(makeMesh('pavilion_entry_awning', makeRoundedBox(1.86 * S, 0.12 * S, 1.04 * S, 0.03 * S, 2, 2.4), matCanvas));
    awningCanopy.position.set(0, wallBaseY + L.alcoveH + 0.14 * S, awningZ);
    awningCanopy.rotation.x = 0.20;
    animGroup.add(awningCanopy);

    const awningHeader = makeMesh('pavilion_awning_header', bakeConvexEdgeHighlight(makeRoundedBox(1.76 * S, 0.26 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matTimber);
    awningHeader.position.set(0, wallBaseY + L.alcoveH + 0.02 * S, frontWallZ + 1.02 * S);
    animGroup.add(awningHeader);

    const spearTipGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.05 * S], [0.072 * S, 0.14 * S], [0.03 * S, 0.28 * S], [0, 0.38 * S]
    ], lodSeg(8, 6));
    for (const sgn of [-1, 1]) {
        const px = sgn * 0.84 * S;
        const pz = frontWallZ + 0.98 * S;
        makeStrutBetween(`pavilion_awning_pole_${sgn > 0 ? 'l' : 'r'}`, [px, deckBaseY + 0.02 * S, pz], [px, wallBaseY + L.alcoveH + 0.18 * S, pz], 0.048 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        const tip = makeMesh(`pavilion_awning_speartip_${sgn > 0 ? 'l' : 'r'}`, spearTipGeo, matBrass);
        tip.position.set(px, wallBaseY + L.alcoveH + 0.18 * S, pz);
        animGroup.add(tip);
    }
    spearTipGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_pavilion_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.canvas, primaryColor: '#F0C65A', accentColor: pal.cream
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('pavilion_heraldry_lintel', awningHeader, heraldryMat, [0.42 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Tension Guy Ropes & Ground Stakes (Strictly Clamped Inside Plinth)
    const maxStakeX = L.plinthW * 0.5 - 0.18 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.18 * S;
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake * 0.7, 0.02 * S], [L.rStake, 0.26 * S], [L.rStake * 1.15, 0.32 * S], [0, 0.36 * S]
    ], lodSeg(8, 6));

    const ropeAnchors = [
        [L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ + L.tentD * 0.42, Math.min(L.tentW * 0.50 + 0.54 * S, maxStakeX), Math.min(tentCenterZ + L.tentD * 0.42 + 0.36 * S, maxStakeZ)],
        [-L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ + L.tentD * 0.42, -Math.min(L.tentW * 0.50 + 0.54 * S, maxStakeX), Math.min(tentCenterZ + L.tentD * 0.42 + 0.36 * S, maxStakeZ)],
        [L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ - L.tentD * 0.42, Math.min(L.tentW * 0.50 + 0.54 * S, maxStakeX), Math.max(tentCenterZ - L.tentD * 0.42 - 0.36 * S, -maxStakeZ)],
        [-L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ - L.tentD * 0.42, -Math.min(L.tentW * 0.50 + 0.54 * S, maxStakeX), Math.max(tentCenterZ - L.tentD * 0.42 - 0.36 * S, -maxStakeZ)],
        [L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ, Math.min(L.tentW * 0.50 + 0.56 * S, maxStakeX), tentCenterZ],
        [-L.tentW * 0.50, roofBaseY - 0.02 * S, tentCenterZ, -Math.min(L.tentW * 0.50 + 0.56 * S, maxStakeX), tentCenterZ]
    ];
    for (let i = 0; i < ropeAnchors.length; i++) {
        const [ax, ay, az, sx, sz] = ropeAnchors[i];
        makeStrutBetween(`pavilion_guy_rope_${i + 1}`, [ax, ay, az], [sx, L.plinthH + 0.20 * S, sz], L.rRope, matRope, { parent: animGroup, embed: 0.02 * S });
        const stake = makeMesh(`pavilion_stake_${i + 1}`, stakeGeo, matTimber);
        stake.position.set(sx, L.plinthH - 0.04 * S, sz);
        stake.rotation.z = sx > 0 ? -0.26 : 0.26;
        animGroup.add(stake);
    }
    stakeGeo.dispose();

    // 7. Back-3/4 Supply Details (Always Present for 4-View Polish)
    const rearCrateZ = Math.max(tentCenterZ - L.tentD * 0.5 - 0.34 * S, -(L.plinthD * 0.5 - 0.38 * S));
    const rearCrate = makeMesh('pavilion_rear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matTimber);
    rearCrate.position.set(0.45 * S, L.plinthH + 0.24 * S, rearCrateZ);
    rearCrate.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(rearCrate);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.24 * S], [0.27 * S, 0.44 * S], [0.22 * S, 0.66 * S], [0, 0.66 * S]
    ], lodSeg(12, 8));
    const rearBarrel = makeMesh('pavilion_rear_barrel', barrelGeo, matTimber);
    rearBarrel.position.set(-0.42 * S, L.plinthH - 0.02 * S, rearCrateZ);
    animGroup.add(rearBarrel);
    const hoopGeo = makeLatheProfile([
        [0, -0.025 * S], [0.276 * S, -0.025 * S], [0.276 * S, 0.025 * S], [0, 0.025 * S]
    ], lodSeg(12, 8));
    for (const [hi, hy] of [0.16 * S, 0.50 * S].entries()) {
        const hoop = makeMesh(`pavilion_barrel_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(-0.42 * S, L.plinthH + hy, rearCrateZ);
        animGroup.add(hoop);
    }
    barrelGeo.dispose();
    hoopGeo.dispose();

    // 8. Hero Asymmetric Siege Command Gear (Structure Knob: hasWarCampGear)
    if (hasWarCampGear) {
        const gearFrontZ = Math.min(frontWallZ + 0.68 * S, L.plinthD * 0.5 - 0.42 * S);

        // Left-Front (+X): Camp Lantern Post with Hanging Iron Cage Lantern
        const lpX = Math.min(L.tentW * 0.44, L.plinthW * 0.5 - 0.44 * S);
        const lpH = 2.08 * S;
        const lanternPost = markNamedPart(makeMesh('camp_lantern_post', makeRoundedBox(0.14 * S, lpH, 0.14 * S, 0.025 * S, 2, 2.5), matTimber));
        lanternPost.position.set(lpX, L.plinthH + lpH * 0.5 - 0.02 * S, gearFrontZ);
        animGroup.add(lanternPost);

        const armEndX = lpX - 0.46 * S;
        const armY = L.plinthH + lpH - 0.14 * S;
        makeStrutBetween('camp_lantern_arm', [lpX, armY, gearFrontZ], [armEndX, armY, gearFrontZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('camp_lantern_brace', [lpX, armY - 0.36 * S, gearFrontZ], [lpX - 0.30 * S, armY, gearFrontZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('camp_lantern_chain', [armEndX, armY, gearFrontZ], [armEndX, armY - 0.24 * S, gearFrontZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('camp_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.10 * S], [0, 0.14 * S]], lodSeg(8, 6)), matIron);
        lanternCap.position.set(armEndX, armY - 0.36 * S, gearFrontZ);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh('camp_lantern_core', makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.035 * S, 2, 2.4), matGlow, false));
        lanternCore.position.set(armEndX, armY - 0.49 * S, gearFrontZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('camp_lantern_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanternBase.position.set(armEndX, armY - 0.64 * S, gearFrontZ);
        animGroup.add(lanternBase);

        // Right-Front (-X): Siege War Standard Pole + Skinned Gonfalon + Weapon Rack & Round Shield
        const stdX = -Math.min(L.tentW * 0.46, L.plinthW * 0.5 - 0.42 * S);
        const stdH = 2.95 * S;
        const stdPole = markNamedPart(makeMesh('siege_standard_pole', makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.044 * S, stdH], [0, stdH + 0.04 * S]
        ], lodSeg(10, 8)), matTimber));
        stdPole.position.set(stdX, L.plinthH - 0.02 * S, gearFrontZ - 0.16 * S);
        animGroup.add(stdPole);

        const stdCrossbar = makeMesh('siege_standard_crossbar', makeRoundedBox(0.74 * S, 0.06 * S, 0.06 * S, 0.018 * S, 1, 2.5), matBrass);
        stdCrossbar.position.set(stdX, L.plinthH + stdH - 0.22 * S, gearFrontZ - 0.16 * S);
        animGroup.add(stdCrossbar);

        const stdBannerPivot = mountPivotAtLocal('flag_standard_pivot', animGroup, [stdX, L.plinthH + stdH - 0.24 * S, gearFrontZ - 0.12 * S], {
            role: 'flag_wind', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-20, 20] }, idleMotion: { swayAmpDeg: 7, swayHz: 0.7 }
        });
        const gonfalonGeo = makeSubdividedSheet(0.58 * S, 1.18 * S, 0.018 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const gonfalonRig = bindAutoSkinByAxis('siege_standard_banner', gonfalonGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_standard', axis: 'y', invert: true, pinRoot: true, parent: stdBannerPivot, ignoreGroundAlign: true
        });
        if (gonfalonRig && gonfalonRig.mesh) gonfalonRig.mesh.receiveShadow = false;

        // Leaning Round Heraldic Shield (Strictly Inside Plinth)
        const rShield = 0.36 * S;
        const shieldGeo = makeLatheProfile([
            [0, -0.04 * S], [rShield, -0.02 * S], [rShield, 0.03 * S], [rShield * 0.78, 0.06 * S], [0, 0.08 * S]
        ], lodSeg(16, 12));
        shieldGeo.rotateX(Math.PI * 0.5);
        const shieldMesh = markNamedPart(makeMesh('camp_heraldic_shield', shieldGeo, matTimber));
        shieldMesh.position.set(stdX + 0.38 * S, L.plinthH + rShield * 0.92, gearFrontZ + 0.06 * S);
        shieldMesh.rotation.set(-0.22, 0.38, 0);
        animGroup.add(shieldMesh);

        const shieldRim = makeMesh('camp_shield_boss', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.08 * S, 0.05 * S], [0, 0.07 * S]
        ], lodSeg(10, 8)), matBrass);
        shieldRim.rotation.x = Math.PI * 0.5;
        shieldRim.position.set(0, 0, 0.06 * S);
        shieldMesh.add(shieldRim);

        const shieldDecalMat = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.canvas, primaryColor: '#F0C65A', accentColor: pal.cream
            });
        }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });
        mountSurfaceDecal('camp_shield_emblem', shieldMesh, shieldDecalMat, [rShield * 1.65, rShield * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: shieldMesh
        });

        // Timber Weapon Rack with Two Chunky Siege Spears
        const rackX = stdX - 0.12 * S;
        const rackZ = gearFrontZ + 0.10 * S;
        const rackBase = makeMesh('camp_weapon_rack_base', makeRoundedBox(0.56 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTimber);
        rackBase.position.set(rackX, L.plinthH + 0.04 * S, rackZ);
        animGroup.add(rackBase);
        for (const ox of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`camp_spear_shaft_${ox > 0 ? 'l' : 'r'}`, [rackX + ox, L.plinthH + 0.04 * S, rackZ], [rackX + ox * 0.9, L.plinthH + 1.56 * S, rackZ - 0.12 * S], 0.026 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            const head = makeMesh(`camp_spear_head_${ox > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.05 * S, 0.08 * S], [0, 0.28 * S]], lodSeg(6, 6)), matIron);
            head.position.set(rackX + ox * 0.9, L.plinthH + 1.54 * S, rackZ - 0.12 * S);
            head.rotation.x = -0.08;
            animGroup.add(head);
        }
    }

    // 9. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, deckBaseY + L.deckH, frontWallZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, peakY + 0.16 * S, tentCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + L.alcoveH + 0.02 * S, frontWallZ + 1.08 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee'] });

    addAutoCollider([plinth, deckMesh], { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([tentBody, alcoveFrame], { name: 'col_pavilion_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}