// Asset: gold_bar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'gold_bar',
    name: 'Gold Bar Bullion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_currency'],
    sceneTags: ['gold', 'bullion', 'ingot', 'treasure', 'loot', 'pickup', 'mint', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        alloyFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_bullion', 'platinum_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackTier: { type: 'select', group: 'structure', default: 'trio', options: ['single', 'trio', 'pyramid'] },
        hasVelvetTray: { type: 'boolean', group: 'structure', default: true },
        ingotHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Trio Bullion', values: { alloyFinish: 'royal_gold', accentColor: '', stackTier: 'trio', hasVelvetTray: true, ingotHeight: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Pocket Ingot', values: { alloyFinish: 'royal_gold', accentColor: '', stackTier: 'single', hasVelvetTray: false, ingotHeight: 0.80, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vault Pyramid Stack', values: { alloyFinish: 'royal_gold', accentColor: '#8B1E3F', stackTier: 'pyramid', hasVelvetTray: true, ingotHeight: 1.20, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Assay Seal', values: { alloyFinish: 'royal_gold', accentColor: '#FF9E2C', stackTier: 'trio', hasVelvetTray: true, ingotHeight: 1.05, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Platinum Mint Reserve', values: { alloyFinish: 'platinum_mint', accentColor: '#2F6FD6', stackTier: 'single', hasVelvetTray: true, ingotHeight: 1.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_coin_pouch', 'royal_gem_casket', 'vault_key_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const alloyFinish = pick(options.alloyFinish, ['royal_gold', 'rose_bullion', 'platinum_mint'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackTier = pick(options.stackTier, ['single', 'trio', 'pyramid'], 'trio');
    const hasVelvetTray = options.hasVelvetTray !== undefined ? Boolean(options.hasVelvetTray) : true;
    const ingotHeight = clamp(options.ingotHeight, 0.75, 1.30, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ alloyFinish, accentColor, stackTier, hasVelvetTray, ingotHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags,
        rarity: stackTier === 'pyramid' ? 'legendary' : stackTier === 'trio' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_gold: { metal: '#E8B838', trim: '#C68E28', velvet: '#7E1E32', leather: '#5A3A22', wood: '#6E4726', wax: '#B8293D', glow: '#FFAE34', label: '999.9 FINE GOLD' },
        rose_bullion: { metal: '#E39D7E', trim: '#B87256', velvet: '#4A2040', leather: '#4D3226', wood: '#5C3A28', wax: '#9E2A4A', glow: '#FF7096', label: '999.5 ROSE GOLD' },
        platinum_mint: { metal: '#C8D4E0', trim: '#8C99A8', velvet: '#1F3B6E', leather: '#343A44', wood: '#4A3A30', wax: '#2F6FD6', glow: '#00E5FF', label: '999.9 PLATINUM' }
    };
    const pal = PALETTES[alloyFinish] || PALETTES.royal_gold;
    const velvetHex = resolveHex(accentColor, pal.velvet);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowCount = stackTier === 'pyramid' ? 3 : stackTier === 'trio' ? 2 : 1;
    const barW = 0.25 * S;
    const barH = 0.072 * ingotHeight * S;
    const barD = 0.118 * S;
    const barGapZ = 0.010 * S;
    const baseSpanZ = rowCount * barD + (rowCount - 1) * barGapZ;
    const trayBorder = 0.024 * S;
    const trayInnerW = barW + 0.068 * S;
    const trayInnerD = baseSpanZ + 0.068 * S;
    const trayW = trayInnerW + trayBorder * 2;
    const trayD = trayInnerD + trayBorder * 2;
    const trayH = 0.044 * S;
    const trayRecessDepth = 0.016 * S;
    const footH = 0.014 * S;
    const trayCenterY = footH + trayH * 0.5 - 0.004 * S;
    const trayTopY = trayCenterY + trayH * 0.5;
    const velvetTopY = trayTopY - trayRecessDepth + 0.008 * S;
    const baseY = hasVelvetTray ? (velvetTopY - 0.003 * S) : 0;
    const stackStepY = barH - 0.003 * S;
    const totalStackH = baseY + barH + (rowCount - 1) * stackStepY;

    const L = strictLayout({
        S, rowCount, barW, barH, barD, barGapZ, baseSpanZ,
        topW: barW * 0.78, topD: barD * 0.78,
        trayBorder, trayInnerW, trayInnerD, trayW, trayD, trayH, trayRecessDepth,
        footH, trayCenterY, trayTopY, velvetTopY, baseY, stackStepY, totalStackH,
        centerY: totalStackH * 0.5,
        rFoot: 0.016 * S, rStud: 0.0065 * S, rSeal: 0.022 * S, rGem: 0.011 * S
    });

    const matGold = makeMat('mat_gold_bullion', 'primary_surface', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_assay_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: velvetHex, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWax = makeMat('mat_assay_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGem = makeMat('mat_assay_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const stampDecalMat = makeCanvasDecal('mat_bullion_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4B0C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = '#5B3D08';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 52);
        ctx.lineTo(w * 0.5 + 34, 88);
        ctx.lineTo(w * 0.5, 124);
        ctx.lineTo(w * 0.5 - 34, 88);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFE48A';
        ctx.beginPath();
        ctx.arc(w * 0.5, 88, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4E3206';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('ROYAL MINT', w * 0.5, 168, w - 96);
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('999.9', w * 0.5, 232, w - 96);
        ctx.font = 'bold 28px monospace';
        ctx.fillText(pal.label, w * 0.5, 290, w - 96);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('1000g · NO. 08492', w * 0.5, 344, w - 96);
    }, { width: 512, height: 384, roughness: 0.34, metalness: 0.48 });

    const waxDecalMat = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5D06B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE38E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 92px Georgia, serif';
        ctx.fillText('Au', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    const plaqueDecalMat = makeCanvasDecal('mat_tray_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2505';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.fillText('FINE BULLION · 999.9', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.alloyFinish] || PALETTES.royal_gold;
        const vHex = rHex(applied.accentColor, p.velvet);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gold_bullion) matByName.mat_gold_bullion.color.set(p.metal);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_assay_leather) matByName.mat_assay_leather.color.set(p.leather);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(vHex);
        if (matByName.mat_assay_wax) matByName.mat_assay_wax.color.set(p.wax);
        if (matByName.mat_assay_gem) {
            matByName.mat_assay_gem.color.set(gHex);
            setDayEmissive(matByName.mat_assay_gem, gHex, 0.25);
            setNightEmissive(matByName.mat_assay_gem, gHex, 1.40);
        }
    });

    if (hasVelvetTray) {
        const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecessDepth, 0.005 * S, { upAxis: '+y' }
        ));
        const trayMesh = markNamedPart(makeMesh('tray_wood_frame', trayGeo, matWood));
        trayMesh.position.set(0, L.trayCenterY, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const velvetGeo = makeRoundedBox(L.trayInnerW - 0.008 * S, 0.010 * S, L.trayInnerD - 0.008 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
        const velvetMesh = markNamedPart(makeMesh('tray_velvet_liner', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.velvetTopY - 0.005 * S, 0);
        animGroup.add(velvetMesh);
        velvetGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.45],
            [L.rFoot * 0.84, L.footH], [0, L.footH]
        ], 12));
        const fx = L.trayW * 0.5 - L.trayBorder * 0.85;
        const fz = L.trayD * 0.5 - L.trayBorder * 0.85;
        const cornerSignPairs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.005 * S, { segments: 1, smoothness: 2.3 }));
        for (const [ci, pair] of cornerSignPairs.entries()) {
            const [sx, sz] = pair;
            const foot = makeMesh(`tray_brass_foot_${ci + 1}`, footGeo, matTrim);
            foot.position.set(sx * fx, 0, sz * fz);
            animGroup.add(foot);

            const brk = makeMesh(`tray_corner_bracket_${ci + 1}`, bracketGeo, matTrim);
            brk.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.trayCenterY, sz * (L.trayD * 0.5 - 0.011 * S));
            animGroup.add(brk);
        }
        footGeo.dispose();
        bracketGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.48, L.trayH * 0.54, 0.010 * S, 0.002 * S, { segments: 1, smoothness: 2.2 }));
        const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matTrim));
        plaqueMesh.position.set(0, L.trayCenterY, L.trayD * 0.5 + 0.003 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('tray_front_plaque_decal', plaqueMesh, plaqueDecalMat, [L.trayW * 0.42, L.trayH * 0.36], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
        });

        const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.trayH * 0.58, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.2 }));
        for (const [ri, sx] of [-1, 1].entries()) {
            const clasp = makeMesh(`tray_rear_clasp_${ri + 1}`, rearClaspGeo, matTrim);
            clasp.position.set(sx * L.trayW * 0.28, L.trayCenterY, -L.trayD * 0.5 - 0.003 * S);
            animGroup.add(clasp);
        }
        rearClaspGeo.dispose();
    }

    const ingotSlots = [];
    for (let tier = 0; tier < L.rowCount; tier++) {
        const countInTier = L.rowCount - tier;
        const tierY = L.baseY + tier * L.stackStepY;
        const spanZ = countInTier * L.barD + (countInTier - 1) * L.barGapZ;
        for (let k = 0; k < countInTier; k++) {
            const zPos = -spanZ * 0.5 + L.barD * 0.5 + k * (L.barD + L.barGapZ);
            const yawJitter = tier === L.rowCount - 1 ? 0 : (rand() - 0.5) * 0.035;
            ingotSlots.push({ idx: ingotSlots.length, y: tierY, z: zPos, yaw: yawJitter, isHero: tier === L.rowCount - 1 && k === 0 });
        }
    }

    const barBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.011 * S, {
        segments: 2, smoothness: 2.35, taper: 0.78, taperAnchor: 'bottom'
    }));
    const stampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.80, 0.008 * S, L.topD * 0.74, 0.002 * S, {
        segments: 1, smoothness: 2.2
    }));
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.barH * 0.42, L.barD * 0.54, 0.003 * S, {
        segments: 1, smoothness: 2.2
    }));
    const frontCartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.40, L.barH * 0.38, 0.010 * S, 0.002 * S, {
        segments: 1, smoothness: 2.2
    }));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);

    let heroBarTopY = L.totalStackH;
    for (const slot of ingotSlots) {
        const barCenterY = slot.y + L.barH * 0.5;
        const barMesh = markNamedPart(makeMesh(`gold_ingot_body_${slot.idx + 1}`, barBodyGeo, matGold));
        barMesh.position.set(0, barCenterY, slot.z);
        barMesh.rotation.y = slot.yaw;
        animGroup.add(barMesh);

        const plateMesh = makeMesh(`gold_ingot_stamp_plate_${slot.idx + 1}`, stampPlateGeo, matTrim);
        plateMesh.position.set(0, slot.y + L.barH + 0.001 * S, slot.z);
        plateMesh.rotation.y = slot.yaw;
        animGroup.add(plateMesh);

        mountSurfaceDecal(`gold_ingot_hallmark_${slot.idx + 1}`, plateMesh, stampDecalMat, [L.topW * 0.70, L.topD * 0.62], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
        });

        for (const [si, sx] of [-1, 1].entries()) {
            const rib = makeMesh(`gold_ingot_side_flute_${slot.idx + 1}_${si + 1}`, sideRibGeo, matTrim);
            const sideX = sx * (L.barW * 0.455);
            rib.position.set(Math.cos(slot.yaw) * sideX, barCenterY, slot.z - Math.sin(slot.yaw) * sideX);
            rib.rotation.y = slot.yaw;
            animGroup.add(rib);
        }

        if (slot.isHero) {
            heroBarTopY = slot.y + L.barH;
            const frontPl = makeMesh('hero_ingot_front_cartouche', frontCartoucheGeo, matTrim);
            frontPl.position.set(0, barCenterY, slot.z + L.barD * 0.455);
            frontPl.rotation.x = -0.16;
            animGroup.add(frontPl);

            const backPl = makeMesh('hero_ingot_rear_cartouche', frontCartoucheGeo, matTrim);
            backPl.position.set(0, barCenterY, slot.z - L.barD * 0.455);
            backPl.rotation.x = 0.16;
            animGroup.add(backPl);

            const studOffsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
            for (const [pi, pair] of studOffsets.entries()) {
                const [sx, sz] = pair;
                const stud = makeMesh(`hero_ingot_proof_stud_${pi + 1}`, studGeo, matTrim);
                stud.position.set(sx * L.topW * 0.36, slot.y + L.barH + 0.003 * S, slot.z + sz * L.topD * 0.33);
                animGroup.add(stud);
            }

            const strapX = -L.barW * 0.25;
            const strapHalfD = L.barD * 0.5 + 0.004 * S;
            const strapTopHalfD = L.topD * 0.5 + 0.006 * S;
            const strapPts = [
                [strapX, slot.y + 0.004 * S, -strapHalfD],
                [strapX, slot.y + L.barH + 0.007 * S, -strapTopHalfD],
                [strapX, slot.y + L.barH + 0.009 * S, 0],
                [strapX, slot.y + L.barH + 0.007 * S, strapTopHalfD],
                [strapX, slot.y + 0.004 * S, strapHalfD]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 14, 6, {
                profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], widthHint: [1, 0, 0]
            });
            animGroup.add(markNamedPart(makeMesh('assay_leather_band', strapGeo, matLeather)));
            strapGeo.dispose();

            const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.3 }));
            const buckleFrame = markNamedPart(makeMesh('assay_clasp_frame', buckleFrameGeo, matTrim));
            buckleFrame.position.set(strapX, barCenterY + 0.004 * S, slot.z + L.barD * 0.465);
            buckleFrame.rotation.x = -0.16;
            animGroup.add(buckleFrame);
            buckleFrameGeo.dispose();

            const bucklePinGeo = makeRoundedBox(0.006 * S, 0.020 * S, 0.014 * S, 0.0015 * S, { segments: 1, smoothness: 2.2 });
            const bucklePin = makeMesh('assay_clasp_pin', bucklePinGeo, matGold);
            bucklePin.position.set(strapX, barCenterY + 0.004 * S, slot.z + L.barD * 0.468);
            bucklePin.rotation.x = -0.16;
            animGroup.add(bucklePin);
            bucklePinGeo.dispose();

            const sealY = slot.y + L.barH + 0.006 * S;
            const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rSeal * 0.96, 0], [L.rSeal, 0.005 * S],
                [L.rSeal * 0.86, 0.009 * S], [0, 0.009 * S]
            ], 14));
            const sealMesh = markNamedPart(makeMesh('assay_wax_seal', sealGeo, matWax));
            sealMesh.position.set(strapX, sealY, slot.z + 0.004 * S);
            animGroup.add(sealMesh);
            sealGeo.dispose();

            mountSurfaceDecal('assay_wax_seal_emblem', sealMesh, waxDecalMat, [L.rSeal * 1.65, L.rSeal * 1.65], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
            });

            for (const [ti, sx] of [-1, 1].entries()) {
                const ribPts = [
                    [strapX + sx * 0.006 * S, sealY + 0.003 * S, slot.z + L.rSeal * 0.72],
                    [strapX + sx * 0.015 * S, sealY + 0.001 * S, slot.z + L.topD * 0.48],
                    [strapX + sx * 0.020 * S, barCenterY + 0.006 * S, slot.z + L.barD * 0.48]
                ];
                const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.006 * S, 0.0045 * S], 8, 5, {
                    profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0], widthHint: [1, 0, 0]
                });
                animGroup.add(makeMesh(`assay_seal_ribbon_${ti + 1}`, ribGeo, matWax));
                ribGeo.dispose();
            }

            const corePivot = mountPivotAtLocal('core_pivot', animGroup, [strapX, barCenterY + 0.004 * S, slot.z + L.barD * 0.482], {
                role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 12, spinAxis: 'z' }
            });
            const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
            const gemMesh = markNamedPart(makeMesh('assay_mint_gem_core', gemGeo, matGem, false));
            gemMesh.scale.set(1.0, 1.0, 0.55);
            corePivot.add(gemMesh);
            gemGeo.dispose();
        }
    }

    barBodyGeo.dispose();
    stampPlateGeo.dispose();
    sideRibGeo.dispose();
    frontCartoucheGeo.dispose();
    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, heroBarTopY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_bar_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}