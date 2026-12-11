// Asset: medieval_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Medieval Tournament Pavilion Tent with dual roof styles (Conical Pavilion / Ridge Marquee),
// skinned heraldic pennant, recessed lantern-lit interior, 512px heraldry decal, and asymmetric camp props.

export const meta = {
    id: 'medieval_tent',
    name: 'Medieval Pavilion Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'pavilion', 'medieval', 'camp', 'tournament', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ivory', options: ['crimson_ivory', 'royal_gold', 'forest_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_pavilion', options: ['conical_pavilion', 'ridge_marquee'] },
        hasCampProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Pavilion',
            values: { colorway: 'crimson_ivory', accentColor: '', footprintWidth: 4.0, roofStyle: 'conical_pavilion', hasCampProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Camp Tent',
            values: { colorway: 'forest_cream', accentColor: '', footprintWidth: 3.4, roofStyle: 'conical_pavilion', hasCampProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Command Marquee',
            values: { colorway: 'royal_gold', accentColor: '', footprintWidth: 4.6, roofStyle: 'ridge_marquee', hasCampProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Camp',
            values: { colorway: 'crimson_ivory', accentColor: '#FF9E2C', footprintWidth: 4.3, roofStyle: 'conical_pavilion', hasCampProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Field Marquee',
            values: { colorway: 'royal_gold', accentColor: '#FFBE42', footprintWidth: 4.3, roofStyle: 'ridge_marquee', hasCampProps: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['medieval_campfire_kettle', 'medieval_weapon_rack', 'medieval_banner_stand', 'medieval_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ivory', 'royal_gold', 'forest_cream'], 'crimson_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const roofStyle = pick(options.roofStyle, ['conical_pavilion', 'ridge_marquee'], 'conical_pavilion');
    const hasCampProps = options.hasCampProps !== undefined ? Boolean(options.hasCampProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCampProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_ivory: { primary: '#B83342', cream: '#EFE4CE', trim: '#D8A648', glow: '#FF9E2C' },
        royal_gold: { primary: '#2B5EB8', cream: '#F3EAD8', trim: '#E0B24C', glow: '#FFBE42' },
        forest_cream: { primary: '#2F7347', cream: '#EDE5D2', trim: '#CFA044', glow: '#FFA838' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isMarquee = roofStyle === 'ridge_marquee';
    const L = strictLayout({
        S,
        plinthH: 0.22 * S,
        rPlinth: (footprintWidth * 0.68 + 0.32) * S,
        wallH: 1.72 * S,
        rWall: footprintWidth * 0.42 * S,
        rEave: footprintWidth * 0.48 * S,
        rApex: 0.14 * S,
        coneH: 1.65 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.11) * S,
        marqueeW: footprintWidth * S,
        marqueeD: footprintWidth * 0.72 * S,
        marqueeRoofW: (footprintWidth + 0.52) * S,
        marqueeRoofD: (footprintWidth * 0.72 + 0.56) * S,
        marqueePitchH: 1.38 * S,
        roofThick: 0.12 * S,
        poleTopY: (0.22 + 1.72 + (isMarquee ? 1.38 : 1.65) + 0.62) * S,
        awningZ: (isMarquee ? footprintWidth * 0.36 : footprintWidth * 0.42) * S + 0.68 * S,
        awningHalfW: 0.66 * S,
        awningH: 1.78 * S,
        rPole: 0.068 * S
    });

    const matGrass = makeMat('mat_tent_grass', 'stone_mineral', { color: '#56A846', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matSoil = makeMat('mat_tent_soil', 'stone_mineral', { color: '#8C7052', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matCanvasPrimary = makeMat('mat_tent_canvas_primary', 'primary_surface', { color: pal.primary, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanvasCream = makeMat('mat_tent_canvas_cream', 'cloth_accent', { color: pal.cream, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrimGold = makeMat('mat_tent_trim_gold', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62 });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: '#8A5A32', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_tent_wood_dark', 'wood_natural', { color: '#5C3A1E', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#C8A878', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D8A648', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matInterior = makeMat('mat_tent_interior', 'primary_surface', { color: '#3E2B1E', roughness: 0.90, metalness: 0.02 });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', { color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas_primary) matByName.mat_tent_canvas_primary.color.set(p.primary);
        if (matByName.mat_tent_canvas_cream) matByName.mat_tent_canvas_cream.color.set(p.cream);
        if (matByName.mat_tent_trim_gold) matByName.mat_tent_trim_gold.color.set(p.trim);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.primary);
        if (matByName.mat_tent_lantern_glow) {
            matByName.mat_tent_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_tent_lantern_glow, g, 1.55);
        }
    });

    // 1. Diorama Plinth & Packed-Earth Floor Pad
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.97, L.plinthH * 0.85],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 16);
    const plinth = markNamedPart(makeMesh('tent_diorama_plinth', plinthGeo, matGrass));
    animGroup.add(plinth);

    const dirtPadGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.78, 0],
        [L.rPlinth * 0.76, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    const dirtPad = makeMesh('tent_dirt_pad', dirtPadGeo, matSoil);
    dirtPad.position.set(0, L.plinthH - 0.012 * S, 0);
    animGroup.add(dirtPad);

    const floorY = L.plinthH + 0.02 * S;
    const eaveY = floorY + L.wallH;

    // Woven interior rug & shaded interior backdrop so the open front doorway has real depth
    const rugW = (isMarquee ? L.marqueeW * 0.78 : L.rWall * 1.45);
    const rugD = (isMarquee ? L.marqueeD * 0.74 : L.rWall * 1.45);
    const interiorRug = makeMesh('tent_interior_rug', makeRoundedBox(rugW, 0.045 * S, rugD, 0.016 * S, 2, 2.5), matInterior);
    interiorRug.position.set(0, floorY + 0.014 * S, 0);
    animGroup.add(interiorRug);

    const stepGeo = makeRoundedBox(0.68 * S, 0.06 * S, 0.34 * S, 0.02 * S, 2, 2.4);
    for (let si = 0; si < 2; si++) {
        const stZ = L.awningZ + 0.16 * S + si * 0.42 * S;
        if (stZ + 0.22 * S < L.rPlinth * 0.90) {
            const stepStone = makeMesh(`tent_entry_step_${si + 1}`, stepGeo, matSoil);
            stepStone.position.set((si === 0 ? -0.04 : 0.05) * S, L.plinthH + 0.018 * S, stZ);
            stepStone.rotation.y = (si === 0 ? 0.06 : -0.05);
            animGroup.add(stepStone);
        }
    }
    stepGeo.dispose();

    const tentBodyNodes = [];
    const guyAnchors = [];
    let roofPeakY = eaveY + L.coneH;

    // 2. Tent Primary Silhouette (Conical Pavilion vs Ridge Marquee)
    if (!isMarquee) {
        const segCount = 8;
        const stepAng = (Math.PI * 2) / segCount;
        const panelW = 2 * L.rWall * Math.sin(stepAng * 0.5) * 1.04;
        const panelGeo = makeRoundedBox(panelW, L.wallH, 0.09 * S, 0.026 * S, 2, 2.4, 0.95);
        const valanceW = 2 * L.rEave * Math.sin(stepAng * 0.5) * 1.03;
        const valanceGeo = makeRoundedBox(valanceW, 0.22 * S, 0.06 * S, 0.02 * S, 2, 2.5);

        // Inner dark liner cone inset cleanly beneath roof gores
        const linerGeo = makeLatheProfile([
            [0, eaveY - 0.04 * S],
            [L.rWall * 0.92, eaveY - 0.04 * S],
            [L.rApex * 0.9, roofPeakY - 0.06 * S],
            [0, roofPeakY - 0.06 * S]
        ], 12);
        const linerMesh = makeMesh('tent_interior_liner', linerGeo, matInterior);
        animGroup.add(linerMesh);
        tentBodyNodes.push(linerMesh);

        for (let i = 0; i < segCount; i++) {
            const ang = i * stepAng;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            const isFront = i === 0;
            const matPanel = (i % 2 === 0) ? matCanvasPrimary : matCanvasCream;

            if (!isFront) {
                const wallPanel = makeMesh(`tent_wall_panel_${i}`, panelGeo, matPanel);
                wallPanel.position.set(sinA * L.rWall, floorY + L.wallH * 0.5 - 0.02 * S, cosA * L.rWall);
                wallPanel.rotation.y = ang;
                animGroup.add(wallPanel);
                tentBodyNodes.push(wallPanel);
            } else {
                // Split parted entrance curtains flanking the +Z opening
                for (const side of [-1, 1]) {
                    const flap = makeMesh(`tent_entry_curtain_${side > 0 ? 'l' : 'r'}`, makeSubdividedSheet(panelW * 0.34, L.wallH * 0.96, 0.055 * S, {
                        segX: 6, segY: 8, topWidthRatio: 1.08, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: true
                    }), matCanvasPrimary);
                    flap.position.set(side * (panelW * 0.34), floorY + L.wallH * 0.49, L.rWall + 0.03 * S);
                    flap.rotation.y = -side * 0.28;
                    animGroup.add(flap);
                    tentBodyNodes.push(flap);

                    const tieBand = makeMesh(`tent_curtain_tie_${side > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.07 * S, 0.11 * S, 0.02 * S, 1, 2.5), matTrimGold);
                    tieBand.position.set(side * (panelW * 0.39), floorY + L.wallH * 0.42, L.rWall + 0.05 * S);
                    animGroup.add(tieBand);
                }
            }

            // Sculpted sagging roof gore panel via makeLoftSurface
            const gorePath = [];
            const goreStations = [];
            const steps = 6;
            for (let s = 0; s <= steps; s++) {
                const t = s / steps;
                const rCur = L.rEave * (1 - t) + L.rApex * t;
                const yCur = eaveY + (roofPeakY - eaveY) * t - L.roofSag * Math.sin(Math.PI * t);
                gorePath.push([sinA * rCur, yCur, cosA * rCur]);
                const wCur = 2 * rCur * Math.sin(stepAng * 0.5) * (1.06 - 0.04 * t);
                goreStations.push({ t, profile: 'd_trim', scaleX: 0.068 * S, scaleY: Math.max(0.06 * S, wCur) });
            }
            const goreGeo = makeLoftSurface(gorePath, goreStations, {
                tubularSeg: 8, radialSeg: 6,
                normalHint: [0, 1, 0], binormalHint: [cosA, 0, -sinA], smoothCapNormals: true
            });
            const goreMesh = makeMesh(`tent_roof_gore_${i}`, goreGeo, matPanel);
            animGroup.add(goreMesh);
            tentBodyNodes.push(goreMesh);

            // Scalloped eave valance skirt
            const valMesh = makeMesh(`tent_eave_valance_${i}`, valanceGeo, (i % 2 === 0) ? matTrimGold : matCanvasPrimary);
            valMesh.position.set(sinA * (L.rEave + 0.015 * S), eaveY - 0.08 * S, cosA * (L.rEave + 0.015 * S));
            valMesh.rotation.y = ang;
            animGroup.add(valMesh);
            tentBodyNodes.push(valMesh);

            // Perimeter corner poles & guy-rope anchor points
            const cornerAng = ang + stepAng * 0.5;
            const cSin = Math.sin(cornerAng);
            const cCos = Math.cos(cornerAng);
            const poleMesh = makeMesh(`tent_eave_pole_${i}`, makeRoundedBox(0.085 * S, L.wallH + 0.06 * S, 0.085 * S, 0.025 * S, 1, 2.5), matWood);
            poleMesh.position.set(cSin * (L.rWall + 0.03 * S), floorY + L.wallH * 0.5 - 0.02 * S, cCos * (L.rWall + 0.03 * S));
            animGroup.add(poleMesh);
            if (i % 2 === 0 || i === 3 || i === 5) {
                guyAnchors.push([cSin * L.rEave, eaveY - 0.02 * S, cCos * L.rEave, cSin, cCos]);
            }
        }
        panelGeo.dispose();
        valanceGeo.dispose();

        // Brass crown collar at apex
        const apexCollar = markNamedPart(makeMesh('tent_apex_collar', makeLatheProfile([
            [0, roofPeakY - 0.05 * S],
            [L.rApex * 1.48, roofPeakY - 0.05 * S],
            [L.rApex * 1.32, roofPeakY + 0.08 * S],
            [L.rApex * 0.72, roofPeakY + 0.16 * S],
            [0, roofPeakY + 0.16 * S]
        ], 12), matBrass));
        animGroup.add(apexCollar);
        tentBodyNodes.push(apexCollar);
    } else {
        // Ridge Marquee Mode (makeFlaredRoof with ridgeAxis: 'x' + evalFlaredRoofY gables)
        roofPeakY = eaveY + L.marqueePitchH;
        const halfW = L.marqueeW * 0.5;
        const halfD = L.marqueeD * 0.5;

        // Back wall + left/right side walls (tapered chunky vinyl)
        const backWall = markNamedPart(makeMesh('tent_marquee_wall_back', makeRoundedBox(L.marqueeW, L.wallH, 0.11 * S, 0.03 * S, 2, 2.4, 0.94), matCanvasCream));
        backWall.position.set(0, floorY + L.wallH * 0.5 - 0.02 * S, -halfD);
        animGroup.add(backWall);
        tentBodyNodes.push(backWall);

        // Decorative back stripe pilaster panels
        for (const sx of [-0.32, 0, 0.32]) {
            const stripe = makeMesh(`tent_marquee_back_stripe_${sx > 0 ? 'l' : (sx < 0 ? 'r' : 'c')}`, makeRoundedBox(L.marqueeW * 0.19, L.wallH * 0.96, 0.03 * S, 0.01 * S, 1, 2.5), matCanvasPrimary);
            stripe.position.set(sx * L.marqueeW, floorY + L.wallH * 0.5, -halfD - 0.058 * S);
            animGroup.add(stripe);
        }

        const sideWallGeo = makeRoundedBox(0.11 * S, L.wallH, L.marqueeD, 0.03 * S, 2, 2.4, 0.94);
        for (const sx of [-1, 1]) {
            const sw = makeMesh(`tent_marquee_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matCanvasPrimary);
            sw.position.set(sx * halfW, floorY + L.wallH * 0.5 - 0.02 * S, 0);
            animGroup.add(sw);
            tentBodyNodes.push(sw);

            const trimBand = makeMesh(`tent_marquee_side_stripe_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.03 * S, L.wallH * 0.95, L.marqueeD * 0.36, 0.01 * S, 1, 2.5), matCanvasCream);
            trimBand.position.set(sx * (halfW + 0.058 * S), floorY + L.wallH * 0.5, 0);
            animGroup.add(trimBand);
        }
        sideWallGeo.dispose();

        // Front parted entrance panels + curtains
        for (const sx of [-1, 1]) {
            const frontWing = makeMesh(`tent_marquee_front_wing_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.marqueeW * 0.32, L.wallH, 0.11 * S, 0.028 * S, 2, 2.4, 0.95), matCanvasCream);
            frontWing.position.set(sx * (halfW - L.marqueeW * 0.16), floorY + L.wallH * 0.5 - 0.02 * S, halfD);
            animGroup.add(frontWing);
            tentBodyNodes.push(frontWing);

            const curtain = makeMesh(`tent_marquee_curtain_${sx > 0 ? 'l' : 'r'}`, makeSubdividedSheet(0.46 * S, L.wallH * 0.94, 0.05 * S, {
                segX: 5, segY: 7, topWidthRatio: 1.05, bottomWidthRatio: 0.72, curveZ: 0.05 * S, pleatAmp: 0.02 * S, pleatCount: 3, centered: true
            }), matCanvasPrimary);
            curtain.position.set(sx * (L.awningHalfW * 0.92), floorY + L.wallH * 0.48, halfD + 0.05 * S);
            curtain.rotation.y = -sx * 0.25;
            animGroup.add(curtain);
            tentBodyNodes.push(curtain);
        }

        // Flared pitched roof (ridgeAxis: 'x' for front-facing +Z entrance)
        const roofBaseY = eaveY - 0.04 * S;
        const marqueeRoof = markNamedPart(makeMesh('tent_marquee_flared_roof', makeFlaredRoof(L.marqueeRoofW, L.marqueePitchH, L.marqueeRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvasPrimary));
        marqueeRoof.position.set(0, roofBaseY, 0);
        animGroup.add(marqueeRoof);
        tentBodyNodes.push(marqueeRoof);

        const ridgeBeam = makeMesh('tent_marquee_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeRoofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matTrimGold);
        ridgeBeam.position.set(0, roofBaseY + L.marqueePitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        // Gable walls sealed to evalFlaredRoofY(..., 'x') + 0.03 * S
        const gHalfD = L.marqueeD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.marqueeW * 0.48, gz, L.marqueeRoofW, L.marqueePitchH, L.marqueeRoofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const gMesh = makeMesh(`tent_marquee_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvasCream);
            gMesh.position.set(sx * (halfW - 0.04 * S), roofBaseY, 0);
            animGroup.add(gMesh);
            tentBodyNodes.push(gMesh);
        }
        gableGeo.dispose();

        // Gold valance trim strips along front/back eaves
        for (const sz of [-1, 1]) {
            const valStrip = makeMesh(`tent_marquee_valance_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.marqueeRoofW * 0.98, 0.18 * S, 0.05 * S, 0.015 * S, 2, 2.5), matTrimGold);
            valStrip.position.set(0, roofBaseY - 0.04 * S, sz * (L.marqueeRoofD * 0.48));
            animGroup.add(valStrip);
        }

        // Corner timber posts & guy-rope anchors
        const postGeo = makeRoundedBox(0.11 * S, L.wallH + 0.04 * S, 0.11 * S, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`tent_marquee_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
                cp.position.set(sx * (halfW + 0.02 * S), floorY + L.wallH * 0.5 - 0.02 * S, sz * (halfD + 0.02 * S));
                animGroup.add(cp);
                guyAnchors.push([sx * L.marqueeRoofW * 0.47, roofBaseY, sz * L.marqueeRoofD * 0.47, sx * 0.72, sz * 0.68]);
            }
        }
        postGeo.dispose();
    }

    // 3. Central Mast Pole(s), Brass Finials & Skinned Heraldic Pennant Flag
    const poleXList = isMarquee ? [-L.marqueeW * 0.34, L.marqueeW * 0.34] : [0];
    for (const [pi, px] of poleXList.entries()) {
        const mastH = L.poleTopY - floorY;
        const mastMesh = markNamedPart(makeMesh(`tent_mast_pole_${pi + 1}`, makeLatheProfile([
            [0, 0], [L.rPole * 1.15, 0], [L.rPole, mastH * 0.85], [L.rPole * 0.78, mastH], [0, mastH]
        ], 10), matWood));
        mastMesh.position.set(px, floorY - 0.02 * S, 0);
        animGroup.add(mastMesh);

        const finialMesh = makeMesh(`tent_brass_finial_${pi + 1}`, makeLatheProfile([
            [0, 0], [L.rPole * 1.5, 0.02 * S], [L.rPole * 1.85, 0.11 * S],
            [L.rPole * 1.1, 0.20 * S], [L.rPole * 0.55, 0.30 * S], [0, 0.38 * S]
        ], 10), matBrass);
        finialMesh.position.set(px, L.poleTopY - 0.04 * S, 0);
        animGroup.add(finialMesh);
    }

    // Skinned pennant flag mounted on primary mast (flag_1..3_bone, zeroed rest pose)
    const flagHostX = poleXList[0];
    const flagLen = 1.05 * S;
    const flagH = 0.34 * S;
    const flagGeo = makeSubdividedSheet(flagLen, flagH, 0.018 * S, {
        segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92, curveZ: 0.08 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateZ(-Math.PI * 0.5);
    flagGeo.translate(0.03 * S, 0, 0);
    const flagRig = bindAutoSkinByAxis('tent_pennant_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, ignoreGroundAlign: true
    });
    flagRig.group.position.set(flagHostX, L.poleTopY - 0.12 * S, 0);
    flagRig.mesh.receiveShadow = false;

    // 4. Projecting Front Entry Awning, Hanging Lantern & 512px Heraldry Crest
    const entryBaseZ = isMarquee ? L.marqueeD * 0.5 : L.rWall;
    const awningDepth = L.awningZ - entryBaseZ + 0.12 * S;
    const awningCanopy = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(L.awningHalfW * 2.28, 0.09 * S, awningDepth + 0.18 * S, 0.025 * S, 2, 2.4), matCanvasPrimary));
    awningCanopy.position.set(0, L.awningH + 0.06 * S, (entryBaseZ + L.awningZ) * 0.5);
    awningCanopy.rotation.x = 0.16;
    animGroup.add(awningCanopy);
    tentBodyNodes.push(awningCanopy);

    const awningTrim = makeMesh('tent_awning_front_trim', makeRoundedBox(L.awningHalfW * 2.32, 0.14 * S, 0.06 * S, 0.018 * S, 2, 2.5), matTrimGold);
    awningTrim.position.set(0, L.awningH - 0.04 * S, L.awningZ + 0.08 * S);
    animGroup.add(awningTrim);

    for (const sx of [-1, 1]) {
        const postX = sx * L.awningHalfW;
        const aPost = makeMesh(`tent_awning_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, L.awningH, 0.11 * S, 0.025 * S, 1, 2.5), matWood);
        aPost.position.set(postX, floorY + L.awningH * 0.5 - 0.04 * S, L.awningZ);
        animGroup.add(aPost);

        const cap = makeMesh(`tent_awning_post_cap_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.085 * S, 0.03 * S], [0.065 * S, 0.12 * S], [0, 0.18 * S]
        ], 8), matBrass);
        cap.position.set(postX, floorY + L.awningH - 0.05 * S, L.awningZ);
        animGroup.add(cap);
    }

    // Hanging entrance lantern (bridges cleanly from awning ridge with iron chain)
    const lanternZ = L.awningZ - 0.18 * S;
    const lanternTopY = L.awningH - 0.02 * S;
    const lanternCoreY = L.awningH - 0.34 * S;
    makeStrutBetween('tent_lantern_chain', [0, lanternTopY + 0.04 * S, lanternZ], [0, lanternCoreY + 0.13 * S, lanternZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('tent_lantern_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.09 * S, 0.08 * S], [0, 0.11 * S]
    ], 8), matIron);
    lanternCap.position.set(0, lanternCoreY + 0.09 * S, lanternZ);
    const lanternCore = markNamedPart(makeMesh('tent_lantern_core', makeRoundedBox(0.16 * S, 0.19 * S, 0.16 * S, 0.03 * S, 2, 2.4), matGlow, false));
    lanternCore.position.set(0, lanternCoreY, lanternZ);
    const lanternBase = makeMesh('tent_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(0, lanternCoreY - 0.11 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // Sculpted wooden heraldic shield on front-right entrance post + 512px Civilization Motif decal
    const shieldPts = [
        [-0.24 * S, 0.28 * S], [0.24 * S, 0.28 * S],
        [0.24 * S, -0.02 * S], [0.14 * S, -0.22 * S],
        [0, -0.32 * S], [-0.14 * S, -0.22 * S], [-0.24 * S, -0.02 * S]
    ];
    const shieldMesh = markNamedPart(makeMesh('tent_entry_shield', makeBeveledExtrude(shieldPts, 0.055 * S, 0.014 * S, { cornerRadius: 0.02 * S }), matWoodDark));
    shieldMesh.position.set(-L.awningHalfW, floorY + 1.18 * S, L.awningZ + 0.075 * S);
    animGroup.add(shieldMesh);

    const heraldryMat = makeCanvasDecal('mat_tent_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.primary, primaryColor: '#E8BC52', accentColor: pal.cream
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tent_shield_crest_decal', shieldMesh, heraldryMat, [0.34 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Guy-Ropes & Ground Stakes (Strictly Clamped Inside Plinth Radius)
    const maxStakeR = L.rPlinth * 0.86;
    const stakeGeo = makeRoundedBox(0.065 * S, 0.32 * S, 0.065 * S, 0.018 * S, 1, 2.5);
    for (const [gi, [ax, ay, az, dx, dz]] of guyAnchors.entries()) {
        const lenXZ = Math.hypot(dx, dz) || 1;
        const nx = dx / lenXZ;
        const nz = dz / lenXZ;
        const curR = Math.hypot(ax, az);
        const stakeR = Math.min(maxStakeR, curR + 0.62 * S);
        const sx = nx * stakeR;
        const sz = nz * stakeR;

        const stake = makeMesh(`tent_ground_stake_${gi + 1}`, stakeGeo, matWoodDark);
        stake.position.set(sx, L.plinthH + 0.08 * S, sz);
        stake.rotation.y = Math.atan2(nx, nz);
        stake.rotation.x = -0.32;
        animGroup.add(stake);

        makeStrutBetween(`tent_guy_rope_${gi + 1}`, [ax, ay, az], [sx, L.plinthH + 0.16 * S, sz], 0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }
    stakeGeo.dispose();

    // 6. Back-3/4 Firewood Stack & Vinyl Grass Tufts (Always Present for 4-View Polish)
    const backZ = -(isMarquee ? L.marqueeD * 0.5 : L.rWall) - 0.34 * S;
    if (Math.abs(backZ) + 0.25 * S < L.rPlinth * 0.88) {
        const logOffsets = [[-0.14 * S, 0.07 * S], [0.14 * S, 0.07 * S], [0, 0.21 * S]];
        for (const [li, [lx, ly]] of logOffsets.entries()) {
            const logGeo = makeTaperedTube([[-0.38 * S, 0, 0], [0.38 * S, 0, 0]], [0.075 * S, 0.068 * S], 6, 8);
            const logMesh = makeMesh(`tent_back_firewood_${li + 1}`, logGeo, matWoodDark);
            logMesh.position.set(lx, L.plinthH + ly, backZ);
            logMesh.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(logMesh);
        }
    }

    const tuftGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    const tuftSpots = [
        [L.rPlinth * 0.76, L.rPlinth * 0.36],
        [-L.rPlinth * 0.78, -L.rPlinth * 0.34],
        [L.rPlinth * 0.52, -L.rPlinth * 0.66]
    ];
    for (const [ti, [tx, tz]] of tuftSpots.entries()) {
        const tuft = makeMesh(`tent_grass_tuft_${ti + 1}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.08 * S, tz);
        tuft.rotation.y = rand() * Math.PI;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 7. Hero Asymmetric Camp Props (Toggleable via hasCampProps)
    if (hasCampProps) {
        // Left flank (+X): Supply Barrel + Wooden Crate + Iron Camp Lantern Post
        const propLeftX = Math.min(L.rPlinth * 0.68, (isMarquee ? L.marqueeW * 0.5 : L.rWall) + 0.56 * S);
        const barrelZ = 0.58 * S;
        const barrelMesh = markNamedPart(makeMesh('tent_supply_barrel', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.28 * S, 0.32 * S], [0.22 * S, 0.64 * S], [0, 0.64 * S]
        ], 12), matWoodDark));
        barrelMesh.position.set(propLeftX, L.plinthH - 0.01 * S, barrelZ);
        animGroup.add(barrelMesh);

        for (const hy of [0.16 * S, 0.48 * S]) {
            const hoop = makeMesh(`tent_barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, makeLatheProfile([
                [0.25 * S, 0], [0.282 * S, 0], [0.282 * S, 0.045 * S], [0.25 * S, 0.045 * S]
            ], 12), matIron);
            hoop.position.set(propLeftX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }

        const crateZ = -0.08 * S;
        const crateMesh = markNamedPart(makeMesh('tent_supply_crate', makeRoundedBox(0.54 * S, 0.48 * S, 0.54 * S, 0.03 * S, 2, 2.4), matWood));
        crateMesh.position.set(propLeftX + 0.06 * S, L.plinthH + 0.23 * S, crateZ);
        crateMesh.rotation.y = 0.22;
        animGroup.add(crateMesh);

        // Right flank (-X): Tall Heraldic Camp Banner Pole & Wooden Weapon Rack
        const propRightX = -Math.min(L.rPlinth * 0.68, (isMarquee ? L.marqueeW * 0.5 : L.rWall) + 0.54 * S);
        const bannerZ = 0.64 * S;
        const bPoleH = 2.48 * S;
        const bPole = markNamedPart(makeMesh('tent_camp_banner_pole', makeRoundedBox(0.08 * S, bPoleH, 0.08 * S, 0.02 * S, 1, 2.5), matWood));
        bPole.position.set(propRightX, L.plinthH + bPoleH * 0.5 - 0.02 * S, bannerZ);
        const bCross = makeMesh('tent_camp_banner_crossbar', makeRoundedBox(0.68 * S, 0.065 * S, 0.065 * S, 0.018 * S, 1, 2.5), matWood);
        bCross.position.set(propRightX, L.plinthH + bPoleH - 0.16 * S, bannerZ);
        const bFinial = makeMesh('tent_camp_banner_finial', makeLatheProfile([
            [0, 0], [0.065 * S, 0.04 * S], [0.04 * S, 0.12 * S], [0, 0.18 * S]
        ], 8), matBrass);
        bFinial.position.set(propRightX, L.plinthH + bPoleH - 0.02 * S, bannerZ);
        const bCloth = markNamedPart(makeMesh('tent_camp_banner_cloth', makeSubdividedSheet(0.52 * S, 1.08 * S, 0.028 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        }), matCanvasPrimary));
        bCloth.position.set(propRightX, L.plinthH + bPoleH - 0.18 * S, bannerZ + 0.045 * S);
        animGroup.add(bPole, bCross, bFinial, bCloth);

        // Simple wooden spear rack behind banner on right flank
        const rackZ = -0.18 * S;
        for (const dz of [-0.28 * S, 0.28 * S]) {
            const leg = makeMesh(`tent_weapon_rack_post_${dz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.07 * S, 0.92 * S, 0.07 * S, 0.018 * S, 1, 2.5), matWoodDark);
            leg.position.set(propRightX, L.plinthH + 0.44 * S, rackZ + dz);
            animGroup.add(leg);
        }
        const rackBar = makeMesh('tent_weapon_rack_bar', makeRoundedBox(0.08 * S, 0.07 * S, 0.68 * S, 0.018 * S, 1, 2.5), matWoodDark);
        rackBar.position.set(propRightX, L.plinthH + 0.72 * S, rackZ);
        animGroup.add(rackBar);

        for (const [si, dz] of [-0.14 * S, 0.14 * S].entries()) {
            const spearShaft = makeMesh(`tent_rack_spear_${si + 1}`, makeRoundedBox(0.042 * S, 1.62 * S, 0.042 * S, 0.012 * S, 1, 2.5), matWood);
            spearShaft.position.set(propRightX - 0.04 * S, L.plinthH + 0.78 * S, rackZ + dz);
            spearShaft.rotation.z = 0.14;
            const spearTip = makeMesh(`tent_rack_spear_tip_${si + 1}`, makeLatheProfile([
                [0, 0], [0.045 * S, 0.04 * S], [0.025 * S, 0.16 * S], [0, 0.26 * S]
            ], 6), matIron);
            spearTip.position.set(propRightX - 0.15 * S, L.plinthH + 1.56 * S, rackZ + dz);
            spearTip.rotation.z = 0.14;
            animGroup.add(spearShaft, spearTip);
        }
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, L.awningZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [poleXList[0], L.poleTopY + 0.34 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.awningHalfW, floorY + 1.18 * S, L.awningZ + 0.11 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tentBodyNodes, { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}