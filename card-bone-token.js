// Asset: card_bone_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'card_bone_token',
    name: 'Card Bone Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'card_resource'],
    sceneTags: ['card', 'bone', 'token', 'boardgame', 'tabletop', 'coin', 'relic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'dark_iron', 'gilded_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tokenThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasCornerLugs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Brass Token', values: { finish: 'aged_brass', accentColor: '', tokenThickness: 1.0, hasStand: true, hasCornerLugs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Iron Coin', values: { finish: 'dark_iron', accentColor: '', tokenThickness: 0.75, hasStand: false, hasCornerLugs: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Gilded Relic', values: { finish: 'gilded_gold', accentColor: '', tokenThickness: 1.35, hasStand: true, hasCornerLugs: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spectral Night Token', values: { finish: 'dark_iron', accentColor: '#00E5FF', tokenThickness: 1.05, hasStand: true, hasCornerLugs: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Loose Gilded Medallion', values: { finish: 'gilded_gold', accentColor: '#FF9E2C', tokenThickness: 1.15, hasStand: false, hasCornerLugs: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tabletop_card_deck_box', 'carved_bone_d20_die', 'brass_life_counter_dial', 'velvet_card_playmat_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['aged_brass', 'dark_iron', 'gilded_gold'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tokenThickness = clamp(options.tokenThickness, 0.75, 1.35, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasCornerLugs = options.hasCornerLugs !== undefined ? Boolean(options.hasCornerLugs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, tokenThickness, hasStand, hasCornerLugs, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const FINISH_PALETTES = {
        aged_brass: { rim: '#C99A49', rimDark: '#7D5C2B', bone: '#EFE3C8', boneRecess: '#B59B76', gem: '#FF9E2C', wood: '#6E4726', felt: '#7A2934' },
        dark_iron: { rim: '#4E5663', rimDark: '#2E333B', bone: '#E6DEC8', boneRecess: '#9C8F79', gem: '#00E5FF', wood: '#4A3423', felt: '#274659' },
        gilded_gold: { rim: '#E5B84B', rimDark: '#9A6F22', bone: '#F7EFE0', boneRecess: '#C2A87E', gem: '#FF3B6B', wood: '#5A3A22', felt: '#5C2238' }
    };
    const pal = FINISH_PALETTES[finish] || FINISH_PALETTES.aged_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rToken = 0.168 * S;
    const standH = hasStand ? 0.056 * S : 0;
    const rimHalfT = 0.034 * S * tokenThickness;

    const L = strictLayout({
        S,
        rToken,
        rInner: rToken * 0.78,
        rimHalfT,
        innerHalfT: rimHalfT * 0.64,
        standH,
        standW: 0.30 * S,
        standD: 0.155 * S,
        tokenCenterY: hasStand ? (standH - 0.014 * S + rToken) : (rToken - 0.004 * S),
        boneHalfLen: rToken * 0.44,
        rShaft: 0.0155 * S,
        rCondyle: 0.0225 * S,
        rBail: 0.026 * S,
        rGem: 0.021 * S
    });

    const matRim = makeMat('mat_token_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matRimDark = makeMat('mat_token_rim_dark', 'secondary_trim', {
        color: pal.rimDark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matBone = makeMat('mat_token_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.54, metalness: 0.02, aoMode: 'warm', microKind: 'horn_bone', weathering: 'subtle'
    });
    const matBoneRecess = makeMat('mat_token_bone_recess', 'stone_mineral', {
        color: pal.boneRecess, roughness: 0.82, metalness: 0.02, aoMode: 'warm', microKind: 'horn_bone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_token_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const drawTokenFaceDecal = (ctx, w, h, isFront) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;

        ctx.strokeStyle = '#4A3520';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#6B4E2E';
        ctx.lineWidth = w * 0.008;
        ctx.setLineDash([w * 0.032, w * 0.020]);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#3B2816';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const px = cx + Math.cos(a) * rOuter * 0.93;
            const py = cy + Math.sin(a) * rOuter * 0.93;
            ctx.beginPath();
            ctx.arc(px, py, i % 3 === 0 ? w * 0.016 : w * 0.009, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#3B2816';
        ctx.font = `bold ${Math.round(w * 0.095)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isFront ? 'I' : '✦', cx, cy - rOuter * 0.66, w * 0.24);
        ctx.fillText(isFront ? 'BONE' : 'RELIC', cx, cy + rOuter * 0.67, w * 0.42);
    };

    const matDecalFront = makeCanvasDecal('mat_token_decal_front', (ctx, w, h) => drawTokenFaceDecal(ctx, w, h, true), {
        size: 512, clipCircle: true, roughness: 0.72, metalness: 0.02
    });
    const matDecalBack = makeCanvasDecal('mat_token_decal_back', (ctx, w, h) => drawTokenFaceDecal(ctx, w, h, false), {
        size: 512, clipCircle: true, roughness: 0.72, metalness: 0.02
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3A2612';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.05, h * 0.12, w * 0.90, h * 0.76);
        ctx.fillStyle = '#2B1B0E';
        ctx.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BONE ×1', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 96, roughness: 0.48, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FINISH_PALETTES[applied.finish] || FINISH_PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_token_rim) matByName.mat_token_rim.color.set(p.rim);
        if (matByName.mat_token_rim_dark) matByName.mat_token_rim_dark.color.set(p.rimDark);
        if (matByName.mat_token_bone) matByName.mat_token_bone.color.set(p.bone);
        if (matByName.mat_token_bone_recess) matByName.mat_token_bone_recess.color.set(p.boneRecess);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        if (matByName.mat_token_gem) {
            matByName.mat_token_gem.color.set(g);
            setDayEmissive(matByName.mat_token_gem, g, 0.28);
            setNightEmissive(matByName.mat_token_gem, g, 1.35);
        }
    });

    // Primary medallion outer metallic rim (watertight closed lathe rotated to face +Z/-Z)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rimHalfT * 0.42],
        [L.rInner - 0.004 * S, -L.rimHalfT * 0.42],
        [L.rInner, -L.rimHalfT * 0.88],
        [L.rInner + 0.010 * S, -L.rimHalfT],
        [L.rToken * 0.94, -L.rimHalfT],
        [L.rToken, -L.rimHalfT * 0.68],
        [L.rToken, L.rimHalfT * 0.68],
        [L.rToken * 0.94, L.rimHalfT],
        [L.rInner + 0.010 * S, L.rimHalfT],
        [L.rInner, L.rimHalfT * 0.88],
        [L.rInner - 0.004 * S, L.rimHalfT * 0.42],
        [0, L.rimHalfT * 0.42]
    ], 24));
    const rimMesh = markNamedPart(makeMesh('token_outer_rim', rimGeo, matRim));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.tokenCenterY, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Recessed bone medallion core disc
    const discGeo = makeLatheProfile([
        [0, -L.innerHalfT],
        [L.rInner + 0.004 * S, -L.innerHalfT],
        [L.rInner + 0.009 * S, -L.innerHalfT * 0.72],
        [L.rInner + 0.009 * S, L.innerHalfT * 0.72],
        [L.rInner + 0.004 * S, L.innerHalfT],
        [0, L.innerHalfT]
    ], 24);
    const discMesh = markNamedPart(makeMesh('token_inner_disc', discGeo, matBoneRecess));
    discMesh.rotation.x = Math.PI * 0.5;
    discMesh.position.set(0, L.tokenCenterY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    // Front and back inked card-token ring decals
    const decalDiam = L.rInner * 1.76;
    mountSurfaceDecal('token_decal_front', discMesh, matDecalFront, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('token_decal_back', discMesh, matDecalBack, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Twin inner metallic bead rings framing front and back faces
    const beadGeo = new THREE.TorusGeometry(L.rInner * 0.96, 0.0065 * S, 8, 24);
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const bead = makeMesh(`token_bezel_ring_${tag}`, beadGeo, matRimDark);
        bead.position.set(0, L.tokenCenterY, sgn * (L.innerHalfT + 0.003 * S));
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 3D Sculpted High-Relief Bone Emblem on both front (+Z) and back (-Z) faces
    const boneTilt = 0.48;
    const cosT = Math.cos(boneTilt);
    const sinT = Math.sin(boneTilt);
    const condyleGeo = makeSmoothBlob(L.rCondyle, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.95, scaleZ: 0.78, seed: 17 });
    const collarGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4);

    for (const [faceTag, zSgn] of [['front', 1], ['back', -1]]) {
        const zBase = zSgn * (L.innerHalfT + 0.005 * S);
        const shaftPts = [];
        const shaftRadii = [L.rShaft * 1.32, L.rShaft * 1.06, L.rShaft * 0.88, L.rShaft * 1.06, L.rShaft * 1.32];
        for (let k = 0; k < 5; k++) {
            const u = -1 + (k / 4) * 2;
            const dLen = u * L.boneHalfLen;
            const bow = (1 - u * u) * 0.004 * S;
            shaftPts.push([
                dLen * cosT - bow * sinT,
                L.tokenCenterY + dLen * sinT + bow * cosT,
                zBase
            ]);
        }
        const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 12, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`token_bone_shaft_${faceTag}`, shaftGeo, matBone)));
        shaftGeo.dispose();

        for (const [endTag, endSgn] of [['l', -1], ['r', 1]]) {
            const ex = endSgn * L.boneHalfLen * cosT;
            const ey = L.tokenCenterY + endSgn * L.boneHalfLen * sinT;
            for (const [lobeIdx, perpSgn] of [[1, 1], [2, -1]]) {
                const lx = ex - perpSgn * 0.0165 * S * sinT + endSgn * 0.006 * S * cosT;
                const ly = ey + perpSgn * 0.0165 * S * cosT + endSgn * 0.006 * S * sinT;
                const condyle = makeMesh(`token_bone_condyle_${faceTag}_${endTag}_${lobeIdx}`, condyleGeo, matBone);
                condyle.position.set(lx, ly, zBase + zSgn * 0.001 * S);
                condyle.rotation.z = boneTilt;
                animGroup.add(condyle);
            }
        }

        const wrapBand = makeMesh(`token_bone_wrap_${faceTag}`, collarGeo, matRimDark);
        wrapBand.position.set(0, L.tokenCenterY, zBase + zSgn * 0.004 * S);
        wrapBand.rotation.z = boneTilt;
        animGroup.add(wrapBand);
    }
    condyleGeo.dispose();
    collarGeo.dispose();

    // Top collector lanyard bail & crown collar (hero top-down silhouette detail)
    const bailCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, L.rimHalfT * 1.45, 0.006 * S, 2, 2.3));
    const bailCollar = makeMesh('token_top_collar', bailCollarGeo, matRimDark);
    bailCollar.position.set(0, L.tokenCenterY + L.rToken - 0.004 * S, 0);
    animGroup.add(bailCollar);
    bailCollarGeo.dispose();

    const bailRingGeo = new THREE.TorusGeometry(L.rBail, 0.0075 * S, 8, 18);
    const bailRing = markNamedPart(makeMesh('token_top_bail', bailRingGeo, matRim));
    bailRing.position.set(0, L.tokenCenterY + L.rToken + L.rBail * 0.72, 0);
    animGroup.add(bailRing);
    bailRingGeo.dispose();

    // Left and right tactile grip notches on outer rim
    const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.046 * S, L.rimHalfT * 1.55, 0.005 * S, 2, 2.4));
    for (const [sideTag, xSgn] of [['l', 1], ['r', -1]]) {
        const notch = makeMesh(`token_side_notch_${sideTag}`, notchGeo, matRimDark);
        notch.position.set(xSgn * (L.rToken - 0.004 * S), L.tokenCenterY, 0);
        animGroup.add(notch);
    }
    notchGeo.dispose();

    // Optional sculpted corner rim lugs + chunky rivets
    if (hasCornerLugs) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, L.rimHalfT * 2.18, 0.006 * S, 2, 2.3));
        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rLug = L.rToken - 0.008 * S;
            const lug = makeMesh(`token_rim_lug_${i + 1}`, lugGeo, matRim);
            lug.position.set(c * rLug, L.tokenCenterY + s * rLug, 0);
            lug.rotation.z = ang;
            animGroup.add(lug);

            for (const [fTag, zSgn] of [['f', 1], ['b', -1]]) {
                const riv = makeMesh(`token_lug_rivet_${i + 1}_${fTag}`, rivetGeo, matRimDark);
                riv.position.set(c * (rLug - 0.002 * S), L.tokenCenterY + s * (rLug - 0.002 * S), zSgn * (L.rimHalfT * 1.08));
                animGroup.add(riv);
            }
        }
        lugGeo.dispose();
        rivetGeo.dispose();
    }

    // Core energy pivot hosting front/back inlaid spirit-bone gems
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.tokenCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const gemBezelGeo = new THREE.TorusGeometry(L.rGem * 0.92, 0.005 * S, 8, 14);
    for (const [faceTag, zSgn] of [['front', 1], ['back', -1]]) {
        const zGem = zSgn * (L.innerHalfT + 0.017 * S);
        const gem = markNamedPart(makeMesh(`token_core_gem_${faceTag}`, gemGeo, matGem, false));
        gem.position.set(0, 0, zGem);
        gem.scale.set(0.95, 1.15, 0.55);
        corePivot.add(gem);

        const bezel = makeMesh(`token_core_bezel_${faceTag}`, gemBezelGeo, matRim);
        bezel.position.set(0, 0, zGem - zSgn * 0.003 * S);
        corePivot.add(bezel);
    }
    gemGeo.dispose();
    gemBezelGeo.dispose();

    // Tabletop display stand vs milled standing foot pad
    if (hasStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.012 * S, 2, 2.35, 0.90));
        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
        plinthMesh.position.set(0, L.standH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const feltGeo = makeRoundedBox(L.standW * 0.80, 0.010 * S, L.standD * 0.72, 0.004 * S, 2, 2.4);
        const feltMesh = makeMesh('stand_felt_inlay', feltGeo, matFelt);
        feltMesh.position.set(0, L.standH + 0.001 * S, 0);
        animGroup.add(feltMesh);
        feltGeo.dispose();

        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.3));
        for (const [cTag, zSgn] of [['front', 1], ['back', -1]]) {
            const cradle = makeMesh(`stand_cradle_${cTag}`, cradleGeo, matRim);
            cradle.position.set(0, L.standH + 0.014 * S, zSgn * (L.rimHalfT + 0.007 * S));
            animGroup.add(cradle);
        }
        cradleGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.standH * 0.62, L.standD * 0.86, 0.005 * S, 2, 2.3));
        for (const [sideTag, xSgn] of [['l', 1], ['r', -1]]) {
            const rail = makeMesh(`stand_side_rail_${sideTag}`, railGeo, matRimDark);
            rail.position.set(xSgn * (L.standW * 0.45), L.standH * 0.34, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.034 * S, 0.012 * S, 0.003 * S, 2, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('stand_plaque_front', plaqueGeo, matRim));
        plaqueMesh.position.set(0, L.standH * 0.46, L.standD * 0.49);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [0.118 * S, 0.028 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.004, parent: animGroup
        });
    } else {
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, L.rimHalfT * 2.15, 0.006 * S, 2, 2.3));
        const footMesh = markNamedPart(makeMesh('token_bottom_foot', footGeo, matRimDark));
        footMesh.position.set(0, 0.012 * S, 0);
        animGroup.add(footMesh);
        footGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tokenCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}