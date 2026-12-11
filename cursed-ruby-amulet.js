// Asset: cursed_ruby_amulet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'cursed_ruby_amulet',
    name: 'Cursed Ruby Amulet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'cursed_relic', 'equippable_amulet'],
    sceneTags: ['amulet', 'ruby', 'cursed', 'relic', 'loot', 'pickup', 'magic', 'gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        curseStyle: { type: 'select', group: 'style', default: 'blood_obsidian', options: ['blood_obsidian', 'gilded_hex', 'abyssal_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasCursedRing: { type: 'boolean', group: 'structure', default: true },
        hasVelvetPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blood Obsidian Relic', values: { curseStyle: 'blood_obsidian', accentColor: '', gemScale: 1.0, hasCursedRing: true, hasVelvetPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pocket Talisman', values: { curseStyle: 'gilded_hex', accentColor: '', gemScale: 0.78, hasCursedRing: false, hasVelvetPlinth: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Bloodstone', values: { curseStyle: 'blood_obsidian', accentColor: '#FF2A55', gemScale: 1.22, hasCursedRing: true, hasVelvetPlinth: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakened Abyssal Curse', values: { curseStyle: 'abyssal_void', accentColor: '#FF3B6B', gemScale: 1.05, hasCursedRing: true, hasVelvetPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Shrine Pendant', values: { curseStyle: 'gilded_hex', accentColor: '#FF7A29', gemScale: 1.12, hasCursedRing: false, hasVelvetPlinth: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['golden_elixir_flask', 'cursed_grimoire_tome', 'obsidian_signet_ring', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const curseStyle = pick(options.curseStyle, ['blood_obsidian', 'gilded_hex', 'abyssal_void'], 'blood_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemScale = clamp(options.gemScale, 0.78, 1.25, 1.0);
    const hasCursedRing = options.hasCursedRing !== undefined ? Boolean(options.hasCursedRing) : true;
    const hasVelvetPlinth = options.hasVelvetPlinth !== undefined ? Boolean(options.hasVelvetPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ curseStyle, accentColor, gemScale, hasCursedRing, hasVelvetPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const PALETTES = {
        blood_obsidian: {
            frame: '#3A3E48', trim: '#C89844', stone: '#363942', velvet: '#6E1E32',
            cord: '#4A2C22', ruby: '#D91A3C', glow: '#FF2E5B', ring: '#2F333C'
        },
        gilded_hex: {
            frame: '#4E3E34', trim: '#D8A84E', stone: '#4A464C', velvet: '#4A1F46',
            cord: '#5A3A22', ruby: '#E02848', glow: '#FF6A3D', ring: '#5C4A38'
        },
        abyssal_void: {
            frame: '#2B2838', trim: '#9A88B8', stone: '#262432', velvet: '#3A183D',
            cord: '#2F2436', ruby: '#C81458', glow: '#FF3B8D', ring: '#2A2538'
        }
    };
    const pal = PALETTES[curseStyle] || PALETTES.blood_obsidian;
    const rubyHex = resolveHex(accentColor, pal.ruby);
    const glowHex = resolveHex(accentColor, pal.glow);

    const gemFactor = 0.74 + 0.26 * gemScale;
    const plinthH = hasVelvetPlinth ? 0.074 * S : 0.026 * S;
    const frameRx = 0.096 * S * gemFactor;
    const frameRy = 0.126 * S * gemFactor;
    const frameDepth = 0.032 * S;
    const medallionY = plinthH + frameRy + (hasVelvetPlinth ? 0.044 * S : 0.032 * S);

    const L = strictLayout({
        S,
        gemScale,
        plinthH,
        rPlinthBot: 0.148 * S,
        rPlinthTop: 0.122 * S,
        frameRx,
        frameRy,
        frameDepth,
        medallionY,
        rGemX: 0.056 * S * gemScale,
        rGemY: 0.072 * S * gemScale,
        gemDepth: 0.042 * S * (0.85 + 0.15 * gemScale),
        gemCenterZ: frameDepth * 0.44,
        rBackBoss: 0.054 * S * gemFactor,
        rRingInner: frameRx + 0.072 * S,
        rRingTube: 0.011 * S
    });

    const matStone = makeMat('mat_amulet_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_amulet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_amulet_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matFrame = makeMat('mat_amulet_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_amulet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRuby = makeMat('mat_amulet_ruby', 'emissive_core', {
        color: rubyHex, roughness: 0.10, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matRing = makeMat('mat_amulet_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });

    const matBackSigil = makeCanvasDecal('mat_amulet_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#25222C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8A84E';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a1 = (i * Math.PI) / 3 - Math.PI * 0.5;
            const a2 = ((i + 2) * Math.PI) / 3 - Math.PI * 0.5;
            ctx.moveTo(cx + Math.cos(a1) * r * 0.60, cy + Math.sin(a1) * r * 0.60);
            ctx.lineTo(cx + Math.cos(a2) * r * 0.60, cy + Math.sin(a2) * r * 0.60);
        }
        ctx.stroke();
        ctx.fillStyle = '#FF4D79';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8C476';
        ctx.font = `bold ${Math.round(w * 0.075)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEX IX', cx, cy + r * 0.76, w * 0.36);
    }, {
        size: 512, clipCircle: true, roughness: 0.38, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.curseStyle] || PALETTES.blood_obsidian;
        const rCol = rHex(applied.accentColor, p.ruby);
        const gCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amulet_stone) matByName.mat_amulet_stone.color.set(p.stone);
        if (matByName.mat_amulet_velvet) matByName.mat_amulet_velvet.color.set(p.velvet);
        if (matByName.mat_amulet_cord) matByName.mat_amulet_cord.color.set(p.cord);
        if (matByName.mat_amulet_frame) matByName.mat_amulet_frame.color.set(p.frame);
        if (matByName.mat_amulet_trim) matByName.mat_amulet_trim.color.set(p.trim);
        if (matByName.mat_amulet_ring) matByName.mat_amulet_ring.color.set(p.ring);
        if (matByName.mat_amulet_ruby) {
            matByName.mat_amulet_ruby.color.set(rCol);
            setDayEmissive(matByName.mat_amulet_ruby, gCol, 0.36);
            setNightEmissive(matByName.mat_amulet_ruby, gCol, 1.45);
        }
        if (matByName.mat_amulet_sigil_decal) {
            setDayEmissive(matByName.mat_amulet_sigil_decal, gCol, 0.18);
            setNightEmissive(matByName.mat_amulet_sigil_decal, gCol, 0.85);
        }
    });

    // ---- Base: Gothic Velvet Plinth OR Coiled Chain Rest ----
    if (hasVelvetPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, L.plinthH * 0.36],
            [L.rPlinthTop * 1.06, L.plinthH * 0.44], [L.rPlinthTop, L.plinthH * 0.92],
            [L.rPlinthTop * 0.88, L.plinthH], [0, L.plinthH]
        ], 8)));
        animGroup.add(markNamedPart(makeMesh('amulet_plinth_base', plinthGeo, matStone)));
        plinthGeo.dispose();

        const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinthTop * 0.86, L.plinthH - 0.010 * S],
            [L.rPlinthTop * 1.04, L.plinthH - 0.006 * S],
            [L.rPlinthTop * 1.02, L.plinthH + 0.008 * S],
            [L.rPlinthTop * 0.84, L.plinthH + 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('amulet_plinth_rim', plinthRimGeo, matTrim));
        plinthRimGeo.dispose();

        const cushionGeo = makeRoundedBox(L.rPlinthTop * 1.50, 0.036 * S, L.rPlinthTop * 1.32, 0.014 * S, 2, 2.4);
        const cushion = markNamedPart(makeMesh('amulet_velvet_cushion', cushionGeo, matVelvet));
        cushion.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(cushion);
        cushionGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const footGeo = makeTaperedTube([
                [c * L.rPlinthTop * 0.92, L.plinthH * 0.72, s * L.rPlinthTop * 0.92],
                [c * (L.rPlinthBot + 0.008 * S), L.plinthH * 0.34, s * (L.rPlinthBot + 0.008 * S)],
                [c * (L.rPlinthBot + 0.014 * S), 0.008 * S, s * (L.rPlinthBot + 0.014 * S)]
            ], [0.009 * S, 0.012 * S, 0.010 * S], 8, 6);
            animGroup.add(makeMesh(`amulet_plinth_foot_${i + 1}`, footGeo, matTrim));
            footGeo.dispose();
        }

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const cradleGeo = makeTaperedTube([
                [sgn * 0.046 * S, L.plinthH + 0.012 * S, -0.016 * S],
                [sgn * 0.056 * S, L.plinthH + 0.048 * S, -0.010 * S],
                [sgn * (L.frameRx * 0.56), L.medallionY - L.frameRy * 0.68, 0.002 * S]
            ], [0.011 * S, 0.009 * S, 0.008 * S], 10, 6);
            animGroup.add(makeMesh(`amulet_cradle_prong_${sideTag}`, cradleGeo, matTrim));
            cradleGeo.dispose();
        }
    } else {
        const coilPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            coilPts.push([Math.cos(a) * L.frameRx * 0.78, 0.012 * S, Math.sin(a) * L.frameRx * 0.62]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.012 * S, 20, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('amulet_chain_coil_base', coilGeo, matCord)));
        coilGeo.dispose();

        const standGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.002 * S], [L.frameRx * 0.52, 0.002 * S], [L.frameRx * 0.36, L.plinthH + 0.022 * S],
            [L.frameRx * 0.24, L.plinthH + 0.048 * S], [0, L.plinthH + 0.048 * S]
        ], 12));
        animGroup.add(makeMesh('amulet_base_cradle', standGeo, matFrame));
        standGeo.dispose();
    }

    // ---- Primary Medallion Frame (Gothic Shield-Oval Silhouette) ----
    const framePts = [];
    const segFrame = 18;
    for (let i = 0; i < segFrame; i++) {
        const a = (i / segFrame) * Math.PI * 2;
        const cs = Math.cos(a), sn = Math.sin(a);
        const pointBias = sn < 0 ? 1.0 + 0.18 * Math.pow(-sn, 2.2) : 1.0 + 0.06 * Math.pow(sn, 2.0);
        const shoulderPinch = 1.0 - 0.14 * Math.pow(Math.abs(sn), 1.8) * (sn < 0 ? 1.35 : 0.7);
        framePts.push([cs * L.frameRx * shoulderPinch, sn * L.frameRy * pointBias]);
    }
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.frameDepth, 0.009 * S, {
        bevelSegments: 2, bevelDepth: 0.008 * S, cornerRadius: 0.006 * S
    }));
    const frameMesh = markNamedPart(makeMesh('amulet_frame_outer', frameGeo, matFrame));
    frameMesh.position.set(0, L.medallionY, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Inner stepped gilded bezel rim (proud of front face by >= 0.007*S)
    const bezelPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * (L.rGemX + 0.016 * S), Math.sin(a) * (L.rGemY + 0.018 * S)]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.016 * S, 0.005 * S, {
        bevelSegments: 2, bevelDepth: 0.005 * S
    }));
    const bezelMesh = markNamedPart(makeMesh('amulet_bezel_inner', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.medallionY, L.frameDepth * 0.42);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Back engraved medallion boss + circular 512px cursed sigil decal
    const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBackBoss * 1.12, 0], [L.rBackBoss * 1.04, 0.014 * S],
        [L.rBackBoss * 0.94, 0.018 * S], [0, 0.018 * S]
    ], 16));
    const backBoss = markNamedPart(makeMesh('amulet_back_boss', backBossGeo, matTrim));
    backBoss.rotation.x = -Math.PI * 0.5;
    backBoss.position.set(0, L.medallionY, -L.frameDepth * 0.42);
    animGroup.add(backBoss);
    backBossGeo.dispose();

    mountSurfaceDecal('amulet_back_sigil_decal', backBoss, matBackSigil, [L.rBackBoss * 1.72, L.rBackBoss * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- Energy Core Pivot + Faceted Cursed Ruby ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.medallionY, L.gemCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });

    const rubyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.gemDepth * 0.20],
        [L.rGemX * 0.96, 0.0],
        [L.rGemX * 1.02, L.gemDepth * 0.28],
        [L.rGemX * 0.72, L.gemDepth * 0.66],
        [L.rGemX * 0.42, L.gemDepth * 0.84],
        [0, L.gemDepth * 0.86]
    ], 8, [1.0, 1.0, L.rGemY / L.rGemX])), 0.14);
    const rubyMesh = markNamedPart(makeMesh('amulet_ruby_core', rubyGeo, matRuby));
    rubyMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(rubyMesh);
    rubyGeo.dispose();

    // Accent top & bottom mini ruby cabochons
    const miniGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.010 * S, 0.014 * S], [0, 0.016 * S]
    ], 6)));
    for (const [tag, dy] of [['top', L.frameRy * 0.82], ['bot', -L.frameRy * 0.86]]) {
        const mg = makeMesh(`amulet_accent_gem_${tag}`, miniGemGeo, matRuby);
        mg.rotation.x = Math.PI * 0.5;
        mg.position.set(0, L.medallionY + dy, L.frameDepth * 0.48);
        animGroup.add(mg);
    }
    miniGemGeo.dispose();

    // ---- 4 Sculpted Gothic Claw Prongs Gripping the Ruby ----
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawGeo = makeTaperedTube([
            [c * (L.rGemX + 0.022 * S), L.medallionY + s * (L.rGemY + 0.024 * S), L.frameDepth * 0.36],
            [c * (L.rGemX + 0.014 * S), L.medallionY + s * (L.rGemY + 0.014 * S), L.gemCenterZ + L.gemDepth * 0.54],
            [c * (L.rGemX * 0.72), L.medallionY + s * (L.rGemY * 0.72), L.gemCenterZ + L.gemDepth * 0.74]
        ], [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
        animGroup.add(makeMesh(`amulet_ruby_claw_${i + 1}`, clawGeo, matTrim));
        clawGeo.dispose();
    }

    // ---- Secondary Gothic Side Thorn-Wings (with Macro Asymmetric Cursed Spur on -X) ----
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const spurBoost = sgn < 0 ? 1.18 : 1.0;
        const wingGeo = makeTaperedTube([
            [sgn * L.frameRx * 0.84, L.medallionY + L.frameRy * 0.14, 0],
            [sgn * (L.frameRx + 0.022 * S * spurBoost), L.medallionY + L.frameRy * 0.24, 0.004 * S],
            [sgn * (L.frameRx + 0.032 * S * spurBoost), L.medallionY - L.frameRy * 0.08, -0.002 * S],
            [sgn * L.frameRx * 0.76, L.medallionY - L.frameRy * 0.42, 0]
        ], [0.013 * S, 0.014 * S, 0.009 * S, 0.007 * S], 10, 6);
        animGroup.add(markNamedPart(makeMesh(`amulet_side_wing_${sideTag}`, wingGeo, matFrame)));
        wingGeo.dispose();
    }

    // Asymmetric cursed horn spur on right (-X) upper crest
    const spurGeo = makeTaperedTube([
        [-L.frameRx * 0.62, L.medallionY + L.frameRy * 0.56, 0.002 * S],
        [-L.frameRx * 0.96, L.medallionY + L.frameRy * 0.84, 0.006 * S],
        [-L.frameRx * 1.16, L.medallionY + L.frameRy * 1.04, 0.008 * S]
    ], [0.011 * S, 0.008 * S, 0.003 * S], 8, 6);
    animGroup.add(makeMesh('amulet_cursed_spur_r', spurGeo, matTrim));
    spurGeo.dispose();

    // ---- Top Gothic Crown Finial, Bail Loop, Clasp & Bottom Drop Finial ----
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0], [-0.044 * S, 0.024 * S], [-0.018 * S, 0.018 * S],
        [0, 0.048 * S], [0.018 * S, 0.018 * S], [0.044 * S, 0.024 * S], [0.036 * S, 0]
    ], 0.020 * S, 0.004 * S, { bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('amulet_crown_crest', crownGeo, matTrim));
    crownMesh.position.set(0, L.medallionY + L.frameRy * 0.94, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const bailPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        bailPts.push([Math.cos(a) * 0.020 * S, L.medallionY + L.frameRy * 1.18 + Math.sin(a) * 0.024 * S, 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 14, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh('amulet_bail_ring', bailGeo, matTrim)));
    bailGeo.dispose();

    const claspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.3);
    const claspMesh = makeMesh('amulet_bail_clasp', claspGeo, matFrame);
    claspMesh.position.set(0, L.medallionY + L.frameRy * 1.08, 0);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const botFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.040 * S], [0.016 * S, -0.016 * S], [0.012 * S, 0.012 * S], [0, 0.016 * S]
    ], 8));
    const botFinial = makeMesh('amulet_bottom_finial', botFinialGeo, matTrim);
    botFinial.position.set(0, L.medallionY - L.frameRy * 1.06, 0);
    animGroup.add(botFinial);
    botFinialGeo.dispose();

    // ---- Draped Braided Necklace Chain (Anchored to Bail & Base) ----
    const chainEndY = hasVelvetPlinth ? L.plinthH + 0.014 * S : 0.012 * S;
    const chainGeo = makeTaperedTube([
        [-0.016 * S, L.medallionY + L.frameRy * 1.24, -0.004 * S],
        [-L.frameRx * 0.92, L.medallionY + L.frameRy * 0.88, -0.042 * S],
        [-L.frameRx * 1.06, L.medallionY - L.frameRy * 0.12, -0.068 * S],
        [-L.frameRx * 0.62, chainEndY, -0.052 * S],
        [0, chainEndY, -0.068 * S],
        [L.frameRx * 0.62, chainEndY, -0.052 * S],
        [L.frameRx * 1.06, L.medallionY - L.frameRy * 0.12, -0.068 * S],
        [L.frameRx * 0.92, L.medallionY + L.frameRy * 0.88, -0.042 * S],
        [0.016 * S, L.medallionY + L.frameRy * 1.24, -0.004 * S]
    ], 0.0095 * S, 24, 8);
    animGroup.add(markNamedPart(makeMesh('amulet_braided_chain', chainGeo, matCord)));
    chainGeo.dispose();

    // ---- 6 Chunky Brass Bezel Rivets (1.5x Vinyl Hardware) ----
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`amulet_bezel_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(
            Math.cos(a) * L.frameRx * 0.82,
            L.medallionY + Math.sin(a) * L.frameRy * 0.78,
            L.frameDepth * 0.50
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // ---- Optional Orbiting Cursed Runic Ring & Levitating Ruby Shards ----
    if (hasCursedRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.medallionY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.22, 0, -0.14] });

        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * (L.rRingInner + L.rRingTube), 0, Math.sin(a) * (L.rRingInner + L.rRingTube)]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 28, 6, { profile: 'strap', closed: true }));
        const ringMesh = markNamedPart(makeMesh('amulet_cursed_ring', ringGeo, matRing));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.024 * S], [0.013 * S, -0.002 * S], [0.009 * S, 0.016 * S], [0, 0.028 * S]
        ], 5)));
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3 + 0.4;
            const rOrb = L.rRingInner + L.rRingTube * 2.2;
            const shard = makeMesh(`amulet_orbit_shard_${i + 1}`, shardGeo, matRuby);
            shard.position.set(Math.cos(a) * rOrb, (rand() - 0.5) * 0.014 * S, Math.sin(a) * rOrb);
            shard.rotation.set((rand() - 0.5) * 0.3, a, (rand() - 0.5) * 0.3);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.medallionY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_amulet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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