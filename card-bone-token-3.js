// Asset: card_bone_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'card_bone_token',
    name: 'Card Bone Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token'],
    sceneTags: ['card', 'bone', 'token', 'boardgame', 'tabletop', 'currency', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tokenThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasRimNotches: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tabletop Bone Token',
            values: { rarity: 'epic', accentColor: '', tokenThickness: 1.0, hasCradleStand: true, hasRimNotches: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Bone Chip',
            values: { rarity: 'common', accentColor: '', tokenThickness: 0.75, hasCradleStand: false, hasRimNotches: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Relic Medallion',
            values: { rarity: 'legendary', accentColor: '', tokenThickness: 1.30, hasCradleStand: true, hasRimNotches: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Soulfire Night Token',
            values: { rarity: 'epic', accentColor: '#00E5FF', tokenThickness: 1.05, hasCradleStand: true, hasRimNotches: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Carved Bone Disc',
            values: { rarity: 'rare', accentColor: '#FF9E2C', tokenThickness: 1.15, hasCradleStand: false, hasRimNotches: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wooden_dice_tray', 'arcane_tarot_deck', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tokenThickness = clamp(options.tokenThickness, 0.75, 1.35, 1.0);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasRimNotches = options.hasRimNotches !== undefined ? Boolean(options.hasRimNotches) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tokenThickness, hasCradleStand, hasRimNotches, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { slate: '#474E58', bone: '#EAE0CE', boneTrim: '#C9BCA6', metal: '#6E7785', wood: '#8B5E38', glow: '#FF9E2C' },
        rare: { slate: '#364354', bone: '#F2EAD9', boneTrim: '#D0C5B0', metal: '#A8B6C8', wood: '#7A4F2C', glow: '#2F81F7' },
        epic: { slate: '#3B3548', bone: '#F7EEDB', boneTrim: '#D8C9AE', metal: '#D4A24C', wood: '#6E4726', glow: '#A371F7' },
        legendary: { slate: '#2E2A36', bone: '#FFF6E5', boneTrim: '#E2CEAA', metal: '#E6B84C', wood: '#5A3A22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rToken = 0.165 * S;
    const halfThick = 0.025 * S * tokenThickness;
    const cradleH = hasCradleStand ? 0.064 * S : 0;
    const tokenCenterY = hasCradleStand ? (cradleH + rToken * 0.80) : (rToken * Math.cos(Math.PI / 8));

    const L = strictLayout({
        S,
        rToken,
        rSlate: rToken * 0.90,
        rBezelInner: rToken * 0.83,
        rInlayOuter: rToken * 0.80,
        rInlayInner: rToken * 0.71,
        halfThick,
        slateDepth: halfThick * 1.84,
        bezelDepth: halfThick * 2.26,
        slateFaceZ: halfThick * 0.92 + 0.004 * S,
        cradleH,
        cradleW: rToken * 1.56,
        cradleD: halfThick * 2.26 + 0.088 * S,
        tokenCenterY,
        boneHalfLen: rToken * 0.43,
        rBoneMid: 0.017 * S,
        rBoneEnd: 0.022 * S,
        rKnob: 0.024 * S,
        rGem: 0.026 * S
    });

    const matSlate = makeMat('mat_token_slate', 'primary_surface', {
        color: pal.slate, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneTrim = makeMat('mat_bone_trim', 'secondary_trim', {
        color: pal.boneTrim, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_rim', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matWood = makeMat('mat_wood_cradle', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGem = makeMat('mat_soul_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_token_front_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 200, 128, 0.72)';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(232, 200, 128, 0.38)';
        ctx.lineWidth = w * 0.008;
        ctx.setLineDash([w * 0.028, w * 0.022]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.strokeStyle = 'rgba(248, 224, 165, 0.85)';
            ctx.lineWidth = w * 0.014;
            ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255, 240, 205, 0.88)';
        ctx.font = `700 ${Math.round(w * 0.105)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx - r * 0.46, cy - r * 0.44, w * 0.16);
        ctx.fillText('I', cx + r * 0.46, cy + r * 0.44, w * 0.16);
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    const matBackDecal = makeCanvasDecal('mat_token_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 200, 128, 0.72)';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(232, 200, 128, 0.46)';
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            const px = cx + Math.cos(a) * r * 0.74;
            const py = cy + Math.sin(a) * r * 0.74;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(248, 224, 165, 0.85)';
        ctx.font = `700 ${Math.round(w * 0.072)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BONE', cx, cy - r * 0.52, w * 0.36);
        ctx.fillText('TOKEN', cx, cy + r * 0.52, w * 0.40);
    }, { size: 512, clipCircle: true, roughness: 0.45, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_token_slate) matByName.mat_token_slate.color.set(p.slate);
        if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.bone);
        if (matByName.mat_bone_trim) matByName.mat_bone_trim.color.set(p.boneTrim);
        if (matByName.mat_metal_rim) matByName.mat_metal_rim.color.set(p.metal);
        if (matByName.mat_wood_cradle) matByName.mat_wood_cradle.color.set(p.wood);
        if (matByName.mat_soul_gem) {
            matByName.mat_soul_gem.color.set(g);
            setDayEmissive(matByName.mat_soul_gem, g, 0.30);
            setNightEmissive(matByName.mat_soul_gem, g, 1.45);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const slateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rSlate), L.slateDepth, 0.004 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const slateMesh = markNamedPart(makeMesh('token_slate_core', slateGeo, matSlate));
    slateMesh.position.set(0, L.tokenCenterY, 0);
    animGroup.add(slateMesh);
    slateGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rToken), L.bezelDepth, 0.007 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2,
        holes: [makeOctagonPts(L.rBezelInner)]
    }));
    const bezelMesh = markNamedPart(makeMesh('token_metal_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, L.tokenCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const inlayRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rInlayOuter), 0.010 * S, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2,
        holes: [makeOctagonPts(L.rInlayInner)]
    }));
    for (const [tag, zDir] of [['front', 1], ['back', -1]]) {
        const inlayMesh = makeMesh(`token_inner_bone_ring_${tag}`, inlayRingGeo, matBoneTrim);
        inlayMesh.position.set(0, L.tokenCenterY, zDir * (L.slateFaceZ + 0.0015 * S));
        animGroup.add(inlayMesh);
    }
    inlayRingGeo.dispose();

    const decalDiam = L.rToken * 1.38;
    mountSurfaceDecal('token_front_decal', slateMesh, matFrontDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('token_back_decal', slateMesh, matBackDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const tiltRad = 0.56;
    const cT = Math.cos(tiltRad), sT = Math.sin(tiltRad);
    const buildBoneEmblem = (tag, zDir, scaleFactor) => {
        const bLen = L.boneHalfLen * scaleFactor;
        const rMid = L.rBoneMid * scaleFactor;
        const rEnd = L.rBoneEnd * scaleFactor;
        const rKn = L.rKnob * scaleFactor;
        const baseZ = zDir * (L.slateFaceZ + 0.004 * S);
        const dirX = zDir * cT;
        const dirY = sT;
        const perpX = -dirY;
        const perpY = dirX;

        const shaftPts = [
            [-dirX * bLen, L.tokenCenterY - dirY * bLen, baseZ + zDir * 0.002 * S],
            [-dirX * bLen * 0.45, L.tokenCenterY - dirY * bLen * 0.45, baseZ + zDir * 0.006 * S],
            [0, L.tokenCenterY, baseZ + zDir * 0.008 * S],
            [dirX * bLen * 0.45, L.tokenCenterY + dirY * bLen * 0.45, baseZ + zDir * 0.006 * S],
            [dirX * bLen, L.tokenCenterY + dirY * bLen, baseZ + zDir * 0.002 * S]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [rEnd, rMid * 0.94, rMid * 0.80, rMid * 0.94, rEnd], 14, 10, {
            capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`bone_shaft_${tag}`, shaftGeo, matBone)));
        shaftGeo.dispose();

        const knobGeo = makeSmoothBlob(rKn, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.04, scaleY: 0.96, scaleZ: 0.72, seed: zDir > 0 ? 17 : 31 });
        let kIdx = 1;
        for (const endSgn of [-1, 1]) {
            const ex = endSgn * dirX * (bLen + rKn * 0.36);
            const ey = L.tokenCenterY + endSgn * dirY * (bLen + rKn * 0.36);
            for (const lobeSgn of [-1, 1]) {
                const knob = makeMesh(`bone_knob_${tag}_${kIdx++}`, knobGeo, matBone);
                knob.position.set(
                    ex + lobeSgn * perpX * rKn * 0.62,
                    ey + lobeSgn * perpY * rKn * 0.62,
                    baseZ + zDir * 0.005 * S
                );
                knob.rotation.z = zDir > 0 ? tiltRad : -tiltRad;
                animGroup.add(knob);
            }
        }
        knobGeo.dispose();

        const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S * scaleFactor, rMid * 2.55, 0.022 * S * scaleFactor, 0.005 * S, 2, 2.35));
        const wrapMesh = makeMesh(`bone_center_wrap_${tag}`, wrapGeo, matMetal);
        wrapMesh.position.set(0, L.tokenCenterY, baseZ + zDir * 0.007 * S);
        wrapMesh.rotation.z = zDir > 0 ? tiltRad : -tiltRad;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();
    };

    buildBoneEmblem('front', 1, 1.0);
    buildBoneEmblem('back', -1, 0.76);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.tokenCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });

    const gemRaw = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    gemRaw.scale(0.92, 1.18, 0.48);
    const gemGeo = bakeConvexEdgeHighlight(gemRaw, 0.14);
    const gemFront = markNamedPart(makeMesh('soul_gem_front', gemGeo, matGem));
    gemFront.position.set(0, 0, L.slateFaceZ + 0.019 * S);
    corePivot.add(gemFront);

    const gemBack = makeMesh('soul_gem_back', gemGeo, matGem);
    gemBack.position.set(0, 0, -(L.slateFaceZ + 0.015 * S));
    gemBack.scale.setScalar(0.80);
    corePivot.add(gemBack);
    gemGeo.dispose();

    if (hasRimNotches) {
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.bezelDepth + 0.012 * S, 0.006 * S, 2, 2.3));
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            const stud = makeMesh(`token_rim_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.cos(a) * (L.rToken - 0.004 * S), L.tokenCenterY + Math.sin(a) * (L.rToken - 0.004 * S), 0);
            stud.rotation.z = a;
            animGroup.add(stud);
        }
        studGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), 0.12);
        const rPip = (L.rToken + L.rBezelInner) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            const pipF = makeMesh(`token_rune_pip_f_${i + 1}`, pipGeo, matGem);
            pipF.position.set(Math.cos(a) * rPip, L.tokenCenterY + Math.sin(a) * rPip, L.bezelDepth * 0.5 + 0.004 * S);
            pipF.scale.set(1.0, 1.0, 0.45);
            animGroup.add(pipF);
        }
        pipGeo.dispose();

        const crownY = L.tokenCenterY + L.rToken * Math.cos(Math.PI / 8);
        const crownArchPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI;
            crownArchPts.push([Math.cos(a) * 0.036 * S, crownY - 0.008 * S + Math.sin(a) * 0.036 * S, 0]);
        }
        const crownGeo = makeTaperedTube(crownArchPts, 0.010 * S, 12, 8, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('token_crown_crest', crownGeo, matMetal)));
        crownGeo.dispose();

        const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, L.bezelDepth + 0.010 * S, 0.006 * S, 2, 2.3));
        const crownCollar = makeMesh('token_crown_collar', crownCollarGeo, matMetal);
        crownCollar.position.set(0, crownY - 0.002 * S, 0);
        animGroup.add(crownCollar);
        crownCollarGeo.dispose();
    }

    if (hasCradleStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.012 * S, 2, 2.3, 0.88));
        const plinthMesh = markNamedPart(makeMesh('cradle_base_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.cradleH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.082 * S, L.cradleD * 0.78, 0.008 * S, 2, 2.3));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const cheek = makeMesh(`cradle_cheek_${side}`, cheekGeo, matWood);
            cheek.position.set(sgn * (L.rToken * 0.64), L.cradleH + 0.022 * S, 0);
            cheek.rotation.z = -sgn * 0.22;
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 0.74, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.3));
        for (const [tag, zDir] of [['front', 1], ['back', -1]]) {
            const br = makeMesh(`cradle_bracket_${tag}`, bracketGeo, matMetal);
            br.position.set(0, L.cradleH * 0.78, zDir * (L.bezelDepth * 0.5 + 0.014 * S));
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.2));
        const plaque = makeMesh('cradle_front_plaque', plaqueGeo, matMetal);
        plaque.position.set(0, L.cradleH * 0.44, L.cradleD * 0.46 + 0.002 * S);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        let rIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`cradle_corner_rivet_${rIdx++}`, rivetGeo, matMetal);
                riv.position.set(sx * (L.cradleW * 0.38), L.cradleH * 0.78, sz * (L.cradleD * 0.36));
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();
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