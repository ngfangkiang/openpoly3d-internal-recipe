// Asset: magic_wand_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// 3D Magic Wand UI Icon Showcase with G2 squircle tile, diagonal sculpted wand,
// spinning 5-point star core, orbiting VFX sparkles, and optional weighted plinth.

export const meta = {
    id: 'magic_wand_icon',
    name: '3D Magic Wand Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'ui_action_wand'],
    sceneTags: ['ui', 'icon', 'magic', 'wand', 'sparkle', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cobalt', options: ['arcane_cobalt', 'royal_starlight', 'emerald_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.02 },
        sparkleCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Cobalt Icon',
            values: { colorway: 'arcane_cobalt', accentColor: '', extrudeDepth: 0.18, sparkleCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Emerald Minimal',
            values: { colorway: 'emerald_prism', accentColor: '', extrudeDepth: 0.14, sparkleCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Starlight',
            values: { colorway: 'royal_starlight', accentColor: '', extrudeDepth: 0.24, sparkleCount: 4, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Magenta Spell',
            values: { colorway: 'arcane_cobalt', accentColor: '#FF3B6B', extrudeDepth: 0.18, sparkleCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Royal Emblem',
            values: { colorway: 'royal_starlight', accentColor: '#FF9E2C', extrudeDepth: 0.22, sparkleCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['star_badge_icon', 'sparkle_ai_icon', 'potion_flask_icon', 'crystal_gem_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cobalt', 'royal_starlight', 'emerald_prism'], 'arcane_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const sparkleCount = clampInt(options.sparkleCount, 0, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, sparkleCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        arcane_cobalt: {
            frame: '#DDE6F2',
            cavity: '#232A38',
            metal: '#D4A24C',
            wandWood: '#52448C',
            plinth: '#262C38',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        royal_starlight: {
            frame: '#F4EAE0',
            cavity: '#2B2230',
            metal: '#E0AE52',
            wandWood: '#7A3E52',
            plinth: '#2C2428',
            glass: '#FFE0A3',
            glow: '#FF9E2C'
        },
        emerald_prism: {
            frame: '#E5F5EE',
            cavity: '#1F2F2E',
            metal: '#B8C4D0',
            wandWood: '#2E6F5E',
            plinth: '#233034',
            glass: '#9FF2DC',
            glow: '#38E8B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.17 * S,
        badgeW: 0.72 * S,
        badgeH: 0.72 * S,
        badgeD: extrudeDepth * S,
        badgeY: hasPedestal ? (0.15 + 0.17 + 0.36 - 0.02) * S : 0,
        rShaftBase: 0.030 * S,
        rShaftTip: 0.020 * S,
        wandBotY: -0.25 * S,
        wandTopY: 0.145 * S,
        rStarOuter: 0.150 * S,
        rStarInner: 0.066 * S,
        rCore: 0.056 * S,
        rStud: 0.020 * S,
        rRivet: 0.011 * S
    });

    const matFrame = makeMat('mat_wand_icon_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.68
    });
    const matCavity = makeMat('mat_wand_icon_cavity', 'secondary_trim', {
        color: pal.cavity, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_wand_icon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWandWood = makeMat('mat_wand_shaft', 'wood_natural', {
        color: pal.wandWood, roughness: 0.56, metalness: 0.05, microKind: 'wood'
    });
    const matGlass = makeMat('mat_wand_crystal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_wand_magic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_icon_frame) matByName.mat_wand_icon_frame.color.set(p.frame);
        if (matByName.mat_wand_icon_cavity) matByName.mat_wand_icon_cavity.color.set(p.cavity);
        if (matByName.mat_wand_icon_metal) matByName.mat_wand_icon_metal.color.set(p.metal);
        if (matByName.mat_wand_shaft) matByName.mat_wand_shaft.color.set(p.wandWood);
        if (matByName.mat_wand_crystal_glass) matByName.mat_wand_crystal_glass.color.set(p.glass);
        if (matByName.mat_wand_magic_glow) {
            matByName.mat_wand_magic_glow.color.set(g);
            setDayEmissive(matByName.mat_wand_magic_glow, g, 0.38);
            setNightEmissive(matByName.mat_wand_magic_glow, g, 1.55);
        }
    });

    const makeStarPoints = (points, rOuter, rInner) => {
        const pts = [];
        const total = points * 2;
        for (let i = 0; i < total; i++) {
            const ang = Math.PI * 0.5 + (i * Math.PI) / points;
            const r = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'wand_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matCavity
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`wand_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'wand_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_wand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAGIC WAND', 38, h * 0.42, w - 76);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(38, h * 0.68, w * 0.42, 12);
            ctx2d.fillStyle = pal.metal;
            ctx2d.beginPath();
            ctx2d.arc(w - 64, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('wand_plaque_face', plaqueHousing, matPlaque, [0.285 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('wand_plinth_stem', makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('wand_stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('wand_stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.020 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    }

    const badgeFrame = markNamedPart(makeMesh(
        'icon_badge_frame',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.12 * S, 3, 2.6),
        matFrame
    ));
    badgeFrame.position.set(0, L.badgeY, 0);

    const frontCavity = markNamedPart(makeMesh(
        'icon_front_cavity',
        makeRecessedPanel(L.badgeW * 0.80, L.badgeH * 0.80, 0.052 * S, 0.038 * S, 0.034 * S, 0.008 * S),
        matCavity
    ));
    frontCavity.position.set(0, L.badgeY, L.badgeD * 0.5 - 0.018 * S);

    const rearCavity = makeMesh(
        'icon_rear_cavity',
        makeRecessedPanel(L.badgeW * 0.68, L.badgeH * 0.58, 0.044 * S, 0.034 * S, 0.026 * S, 0.007 * S),
        matCavity
    );
    rearCavity.rotation.y = Math.PI;
    rearCavity.position.set(0, L.badgeY, -L.badgeD * 0.5 + 0.014 * S);

    const rearPlate = makeMesh(
        'icon_rear_plate',
        makeRoundedBox(L.badgeW * 0.36, L.badgeH * 0.22, 0.022 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    rearPlate.position.set(0, L.badgeY + 0.07 * S, -L.badgeD * 0.5 + 0.002 * S);
    animGroup.add(badgeFrame, frontCavity, rearCavity, rearPlate);

    const ribGeo = makeRoundedBox(L.badgeW * 0.42, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`icon_rear_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(0, L.badgeY - 0.06 * S - i * 0.042 * S, -L.badgeD * 0.5 + 0.004 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`icon_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.badgeW * 0.40), L.badgeY + sy * (L.badgeH * 0.40), L.badgeD * 0.5 + 0.004 * S);
            animGroup.add(stud);
        }
        const sideFin = makeMesh(
            `icon_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, L.badgeH * 0.46, 0.052 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideFin.position.set(sx * (L.badgeW * 0.5 + 0.010 * S), L.badgeY, 0);
        animGroup.add(sideFin);
    }
    studGeo.dispose();

    const topClasp = makeMesh(
        'icon_top_clasp',
        makeRoundedBox(0.16 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    topClasp.position.set(0, L.badgeY + L.badgeH * 0.5 + 0.008 * S, 0);
    animGroup.add(topClasp);

    const wandOffset = makeOffsetGroup(animGroup, 'wand_diagonal_offset', {
        rot: [0, 0, -0.66],
        pos: [-0.025 * S, L.badgeY - 0.025 * S, L.badgeD * 0.5 + 0.008 * S]
    });

    const shaftGeo = makeLatheProfile([
        [0, L.wandBotY],
        [L.rShaftBase * 1.04, L.wandBotY + 0.012 * S],
        [L.rShaftBase, L.wandBotY + 0.06 * S],
        [L.rShaftBase * 0.90, -0.05 * S],
        [L.rShaftTip * 1.15, 0.08 * S],
        [L.rShaftTip, L.wandTopY],
        [0, L.wandTopY + 0.012 * S]
    ], 16);
    const wandShaft = markNamedPart(makeMesh('wand_shaft', shaftGeo, matWandWood));
    wandOffset.add(wandShaft);

    const postGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.054 * S, 0.006 * S, 2, 2.4);
    for (const [idx, py] of [-0.12 * S, 0.05 * S].entries()) {
        const post = makeMesh(`wand_mount_post_${idx + 1}`, postGeo, matMetal);
        post.position.set(0, py, -0.028 * S);
        wandOffset.add(post);
    }
    postGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (_y, t) => L.rShaftBase + (L.rShaftTip - L.rShaftBase) * t,
        L.wandBotY + 0.04 * S,
        L.wandTopY - 0.03 * S,
        { turns: 2.5, samples: 40, thickness: 0.008 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap' }
    );
    wandOffset.add(makeMesh('wand_spiral_ribbon', ribbonGeo, matMetal));

    const pommelGeo = makeLatheProfile([
        [0, L.wandBotY - 0.052 * S],
        [0.038 * S, L.wandBotY - 0.038 * S],
        [0.044 * S, L.wandBotY - 0.014 * S],
        [0.034 * S, L.wandBotY + 0.012 * S],
        [0, L.wandBotY + 0.016 * S]
    ], 14);
    const pommelCap = markNamedPart(makeMesh('wand_pommel_cap', pommelGeo, matMetal));
    const pommelGem = makeMesh(
        'wand_pommel_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
        matGlow,
        false
    );
    pommelGem.position.set(0, L.wandBotY - 0.054 * S, 0);
    wandOffset.add(pommelCap, pommelGem);

    const collarMidGeo = makeLatheProfile([
        [0, -0.032 * S],
        [0.035 * S, -0.024 * S],
        [0.038 * S, -0.010 * S],
        [0.035 * S, 0.004 * S],
        [0, 0.010 * S]
    ], 14);
    const collarMid = makeMesh('wand_collar_mid', collarMidGeo, matMetal);
    const collarTopGeo = makeLatheProfile([
        [0, L.wandTopY - 0.036 * S],
        [0.034 * S, L.wandTopY - 0.024 * S],
        [0.044 * S, L.wandTopY - 0.004 * S],
        [0.026 * S, L.wandTopY + 0.045 * S],
        [0, L.wandTopY + 0.055 * S]
    ], 14);
    const collarTop = markNamedPart(makeMesh('wand_collar_top', collarTopGeo, matMetal));
    wandOffset.add(collarMid, collarTop);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`wand_collar_rivet_${i + 1}`, rivetGeo, matFrame);
        rivet.position.set(Math.cos(ang) * 0.036 * S, -0.010 * S, Math.sin(ang) * 0.036 * S);
        wandOffset.add(rivet);
    }
    rivetGeo.dispose();

    for (const sx of [-1, 1]) {
        const filigreePts = [
            [sx * 0.024 * S, L.wandTopY - 0.012 * S, 0],
            [sx * 0.072 * S, L.wandTopY + 0.010 * S, 0.006 * S],
            [sx * 0.095 * S, L.wandTopY + 0.048 * S, 0.008 * S],
            [sx * 0.064 * S, L.wandTopY + 0.072 * S, 0.004 * S]
        ];
        const filigreeGeo = makeTaperedTube(filigreePts, [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 8, {
            profile: 'round', capEnds: true
        });
        wandOffset.add(makeMesh(`wand_filigree_${sx > 0 ? 'l' : 'r'}`, filigreeGeo, matMetal));
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wandOffset, [0, L.wandTopY + 0.068 * S, 0.008 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    }));

    const starBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeStarPoints(5, L.rStarOuter, L.rStarInner),
        0.040 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 3, cornerRadius: 0.011 * S }
    ));
    const starBody = markNamedPart(makeMesh('wand_star_body', starBodyGeo, matMetal));
    const starCoreGem = makeMesh(
        'wand_star_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    starCoreGem.scale.set(1.0, 1.0, 0.72);
    const starHaloRing = makeMesh('wand_star_halo_ring', new THREE.TorusGeometry(0.064 * S, 0.011 * S, 8, 20), matFrame);
    const starLensGeo = new THREE.SphereGeometry(0.062 * S, 14, 10);
    const starLens = makeMesh('wand_star_lens', starLensGeo, matGlass, false);
    starLens.scale.set(1.0, 1.0, 0.56);
    corePivot.add(starBody, starCoreGem, starHaloRing, starLens);

    if (sparkleCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.badgeY, L.badgeD * 0.5 + 0.045 * S], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
        }));

        const trailPts = [
            [-0.24 * S, 0.04 * S, -0.008 * S],
            [-0.18 * S, 0.22 * S, 0.004 * S],
            [0.02 * S, 0.28 * S, 0.010 * S],
            [0.22 * S, 0.20 * S, 0.002 * S]
        ];
        const trailGeo = makeTaperedTube(trailPts, [0.005 * S, 0.012 * S, 0.014 * S, 0.006 * S], 18, 8, {
            profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1], capEnds: true
        });
        const trailMesh = makeMesh('wand_magic_trail_arc', trailGeo, matGlow, false);
        trailMesh.userData.allowFloat = true;
        ringPivot.add(trailMesh);

        const sparkleSpecs = [
            { pos: [-0.21 * S, 0.19 * S, 0.014 * S], r: 0.056 * S, isGlow: true },
            { pos: [0.23 * S, -0.06 * S, 0.010 * S], r: 0.048 * S, isGlow: false },
            { pos: [-0.04 * S, 0.27 * S, 0.018 * S], r: 0.042 * S, isGlow: true },
            { pos: [0.24 * S, 0.22 * S, 0.008 * S], r: 0.038 * S, isGlow: false }
        ];
        for (let i = 0; i < sparkleCount; i++) {
            const sp = sparkleSpecs[i];
            const spGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                makeStarPoints(4, sp.r, sp.r * 0.30),
                0.020 * S,
                0.005 * S,
                { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S }
            ));
            const spMesh = makeMesh(`wand_orbit_sparkle_${i + 1}`, spGeo, sp.isGlow ? matGlow : matMetal, !sp.isGlow);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.userData.allowFloat = true;
            ringPivot.add(spMesh);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.badgeY + L.badgeH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_magic_wand_icon',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    const pivotMode = hasPedestal ? 'bottom-center' : 'center';
    const alignMode = hasPedestal ? 'auto-bottom' : 'locked';

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: pivotMode,
        shading: meta.shading,
        alignMode,
        rigMetrics: {}
    });
}