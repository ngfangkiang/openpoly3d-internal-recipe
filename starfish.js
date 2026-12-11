// Asset: starfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: 5-Arm Hybrid Skinned Starfish
// Proportions: vinyl_chibi plump disc + 5 radial articulated arms + shell asymmetry

export const meta = {
    id: 'starfish',
    name: 'Coral Reef Starfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_accent'],
    sceneTags: ['aquatic', 'starfish', 'underwater', 'reef', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_tangerine', options: ['coral_tangerine', 'royal_cobalt', 'sunburst_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        armThickness: { type: 'number', group: 'proportion', default: 0.13, min: 0.10, max: 0.17, step: 0.01 },
        hasCrownSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Reef Starfish',
            values: { colorway: 'coral_tangerine', accentColor: '', armLength: 0.56, armThickness: 0.13, hasCrownSpines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Cushion Star',
            values: { colorway: 'sunburst_gold', accentColor: '', armLength: 0.42, armThickness: 0.16, hasCrownSpines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Crown Star',
            values: { colorway: 'royal_cobalt', accentColor: '', armLength: 0.72, armThickness: 0.15, hasCrownSpines: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Tide Star',
            values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', armLength: 0.58, armThickness: 0.13, hasCrownSpines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Comet Star',
            values: { colorway: 'coral_tangerine', accentColor: '#FF9E2C', armLength: 0.68, armThickness: 0.10, hasCrownSpines: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['sea_urchin', 'coral_reef_cluster', 'hermit_crab', 'nautilus_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeFaceted,
        makeSkinnedTube, buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_tangerine', 'royal_cobalt', 'sunburst_gold'], 'coral_tangerine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 0.42, 0.72, 0.56);
    const armThickness = clamp(options.armThickness, 0.10, 0.17, 0.13);
    const hasCrownSpines = options.hasCrownSpines !== undefined ? Boolean(options.hasCrownSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, armThickness, hasCrownSpines, nightMode, scale: S });

    const PALETTES = {
        coral_tangerine: { body: '#E85D43', belly: '#F7D7B5', ossicle: '#FFF2DE', shell: '#2E7D8C', blush: '#FF8A80', glow: '#FF9E2C' },
        royal_cobalt: { body: '#2F6FD6', belly: '#C7DCF5', ossicle: '#EBF4FF', shell: '#D96B52', blush: '#FF9EAA', glow: '#00E5FF' },
        sunburst_gold: { body: '#E6A235', belly: '#FFF1C9', ossicle: '#FFF8E6', shell: '#3B8C5A', blush: '#FF8A80', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_tangerine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rDisc: (0.24 + armThickness * 0.55) * S,
        discH: (0.19 + armThickness * 0.42) * S,
        armLen: armLength * S,
        rArmBase: armThickness * S,
        rArmMid: armThickness * 0.68 * S,
        rArmTip: armThickness * 0.28 * S,
        rEye: 0.044 * S,
        rMadre: 0.046 * S,
        rShell: 0.062 * S,
        hasCrownSpines
    });

    const matBody = makeMat('mat_star_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_star_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matOssicle = makeMat('mat_star_ossicle', 'stone_mineral', {
        color: pal.ossicle, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matShell = makeMat('mat_star_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
    });
    const matBlush = makeMat('mat_star_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.02
    });
    const matMouth = makeMat('mat_star_mouth', 'secondary_trim', {
        color: '#5A221A', roughness: 0.42, metalness: 0.02
    });
    const matGlow = makeMat('mat_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalMadre = makeCanvasDecal('decal_star_madreporite', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C98A54';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.20, cy + Math.sin(a) * rMax * 0.20);
            ctx.quadraticCurveTo(
                cx + Math.cos(a + 0.32) * rMax * 0.58,
                cy + Math.sin(a + 0.32) * rMax * 0.58,
                cx + Math.cos(a + 0.12) * rMax * 0.88,
                cy + Math.sin(a + 0.12) * rMax * 0.88
            );
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_tangerine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_star_body) matByName.mat_star_body.color.set(p.body);
        if (matByName.mat_star_belly) matByName.mat_star_belly.color.set(p.belly);
        if (matByName.mat_star_ossicle) matByName.mat_star_ossicle.color.set(p.ossicle);
        if (matByName.mat_star_shell) matByName.mat_star_shell.color.set(p.shell);
        if (matByName.mat_star_blush) matByName.mat_star_blush.color.set(p.blush);
        if (matByName.mat_star_glow) {
            matByName.mat_star_glow.color.set(g);
            setDayEmissive(matByName.mat_star_glow, g, 0.35);
            setNightEmissive(matByName.mat_star_glow, g, 1.65);
        }
    });

    // Primary root pivot (zeroed at center)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-25, 25] }
    }));

    // Central plump vinyl dome (watertight lathe)
    const discGeo = makeLatheProfile([
        [0, -L.discH * 0.42],
        [L.rDisc * 0.72, -L.discH * 0.40],
        [L.rDisc * 0.98, -L.discH * 0.16],
        [L.rDisc * 1.00, L.discH * 0.08],
        [L.rDisc * 0.84, L.discH * 0.38],
        [L.rDisc * 0.46, L.discH * 0.56],
        [0, L.discH * 0.62]
    ], 24);
    const discMesh = markNamedPart(makeMesh('starfish_disc', discGeo, matBody));
    bodyPivot.add(discMesh);
    discGeo.dispose();

    // Ventral cushion & oral rosette (underside polish, stepped clear of disc bottom)
    const bellyGeo = makeLatheProfile([
        [0, -L.discH * 0.48],
        [L.rDisc * 0.62, -L.discH * 0.46],
        [L.rDisc * 0.86, -L.discH * 0.30],
        [L.rDisc * 0.78, -L.discH * 0.14],
        [0, -L.discH * 0.14]
    ], 20);
    bodyPivot.add(markNamedPart(makeMesh('starfish_belly_pad', bellyGeo, matBelly)));
    bellyGeo.dispose();

    const oralGeo = makeLatheProfile([
        [0, -L.discH * 0.51],
        [L.rDisc * 0.16, -L.discH * 0.50],
        [L.rDisc * 0.24, -L.discH * 0.45],
        [L.rDisc * 0.18, -L.discH * 0.38],
        [0, -L.discH * 0.38]
    ], 14);
    bodyPivot.add(makeMesh('starfish_oral_ring', oralGeo, matOssicle));
    oralGeo.dispose();

    // Dorsal apical crown pearl
    const crownPearlGeo = makeLatheProfile([
        [0, 0],
        [L.rMadre * 0.85, 0.004 * S],
        [L.rMadre * 0.72, L.rMadre * 0.52],
        [0, L.rMadre * 0.68]
    ], 14);
    const crownPearl = makeMesh('starfish_crown_pearl', crownPearlGeo, matGlow, false);
    crownPearl.position.set(0, L.discH * 0.56, 0);
    bodyPivot.add(crownPearl);
    crownPearlGeo.dispose();

    // Off-center biological madreporite button + spiral decal (rear-right dorsal asymmetry)
    const madreGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rMadre * 0.96, -0.008 * S],
        [L.rMadre * 1.00, 0.014 * S],
        [L.rMadre * 0.88, 0.024 * S],
        [0, 0.025 * S]
    ], 16);
    const madreMesh = markNamedPart(makeMesh('starfish_madreporite', madreGeo, matOssicle));
    madreMesh.position.set(-L.rDisc * 0.34, L.discH * 0.44, -L.rDisc * 0.28);
    madreMesh.rotation.set(-0.22, 0, 0.24);
    bodyPivot.add(madreMesh);
    madreGeo.dispose();
    mountSurfaceDecal('starfish_madreporite_decal', madreMesh, decalMadre, [L.rMadre * 1.62, L.rMadre * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: madreMesh
    });

    // Hero Asymmetry: Mini spiral sea-shell & twin barnacles on front-left shoulder
    const shellGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rShell * 0.78, 0],
        [L.rShell * 0.94, L.rShell * 0.34],
        [L.rShell * 0.76, L.rShell * 0.58],
        [L.rShell * 0.58, L.rShell * 0.88],
        [L.rShell * 0.36, L.rShell * 1.24],
        [L.rShell * 0.16, L.rShell * 1.56],
        [0, L.rShell * 1.72]
    ], 14);
    const shellMesh = markNamedPart(makeMesh('starfish_hero_shell', shellGeo, matShell));
    shellMesh.position.set(L.rDisc * 0.42, L.discH * 0.38, L.rDisc * 0.24);
    shellMesh.rotation.set(0.28, 0.45, -0.46);
    bodyPivot.add(shellMesh);
    shellGeo.dispose();

    const barnacleGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.030 * S, -0.008 * S],
        [0.026 * S, 0.018 * S],
        [0.014 * S, 0.032 * S],
        [0, 0.026 * S]
    ], 10);
    const barnacleOffsets = [
        { pos: [L.rDisc * 0.54, L.discH * 0.28, L.rDisc * 0.12], rot: [0.18, 0.2, -0.48], sc: 1.0 },
        { pos: [L.rDisc * 0.34, L.discH * 0.43, L.rDisc * 0.38], rot: [0.34, -0.3, -0.32], sc: 0.76 }
    ];
    for (const [bi, bo] of barnacleOffsets.entries()) {
        const bMesh = makeMesh(`starfish_barnacle_${bi + 1}`, barnacleGeo, matOssicle);
        bMesh.position.set(bo.pos[0], bo.pos[1], bo.pos[2]);
        bMesh.rotation.set(bo.rot[0], bo.rot[1], bo.rot[2]);
        bMesh.scale.setScalar(bo.sc);
        bodyPivot.add(bMesh);
    }
    barnacleGeo.dispose();

    // Expressive Vinyl Face on head_pivot (facing +Z on front brow of disc)
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.discH * 0.24, L.rDisc * 0.62], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-12, 12] }
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eye = buildStylizedEye(`starfish_eye_${side}`, {
            radius: L.rEye, irisColor: '#1E2A38', highlightStyle: 'anime_dual', showLash: true
        });
        eye.group.position.set(sgn * L.rDisc * 0.32, L.discH * 0.14, L.rDisc * 0.18);
        eye.group.rotation.set(-0.22, sgn * 0.26, 0);
        headPivot.add(eye.group);

        const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.75, scaleZ: 0.45, seed: side === 'l' ? 11 : 23 });
        const blush = makeMesh(`starfish_blush_${side}`, blushGeo, matBlush, false);
        blush.position.set(sgn * L.rDisc * 0.44, L.discH * 0.01, L.rDisc * 0.14);
        blush.rotation.set(-0.18, sgn * 0.42, 0);
        headPivot.add(blush);
        blushGeo.dispose();
    }

    const mouthGeo = makeTaperedTube([
        [-0.042 * S, 0.012 * S, 0],
        [-0.020 * S, -0.008 * S, 0.008 * S],
        [0, -0.014 * S, 0.010 * S],
        [0.020 * S, -0.008 * S, 0.008 * S],
        [0.042 * S, 0.012 * S, 0]
    ], [0.007 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.007 * S], 10, 6);
    const mouthMesh = makeMesh('starfish_mouth', mouthGeo, matMouth, false);
    mouthMesh.position.set(0, L.discH * 0.01, L.rDisc * 0.25);
    headPivot.add(mouthMesh);
    mouthGeo.dispose();

    // Shared small bead geometries for arm dorsal ossicles, ventral tube feet & crown spines
    const ossicleGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0, seed: 41 });
    const tubeFootGeo = makeLatheProfile([
        [0, 0.010 * S],
        [0.014 * S, 0.008 * S],
        [0.012 * S, -0.014 * S],
        [0.016 * S, -0.024 * S],
        [0, -0.025 * S]
    ], 8);
    const spineGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));

    // 5 Articulated Radial Arms (0° front, ±72° fin_l/r, ±144° rear_l/r)
    const ARM_DEFS = [
        { pivotName: 'arm_front_pivot', prefix: 'arm_front', angleDeg: 0, role: 'arm_front' },
        { pivotName: 'fin_l_pivot', prefix: 'fin_l', angleDeg: 72, role: 'pectoral_fin' },
        { pivotName: 'arm_rear_l_pivot', prefix: 'arm_rear_l', angleDeg: 144, role: 'arm_rear' },
        { pivotName: 'arm_rear_r_pivot', prefix: 'arm_rear_r', angleDeg: -144, role: 'arm_rear' },
        { pivotName: 'fin_r_pivot', prefix: 'fin_r', angleDeg: -72, role: 'pectoral_fin' }
    ];

    for (const [idx, def] of ARM_DEFS.entries()) {
        const rad = (def.angleDeg * Math.PI) / 180;
        const dx = Math.sin(rad);
        const dz = Math.cos(rad);
        const px = -dz;
        const pz = dx;
        const rootDist = L.rDisc * 0.56;
        const embedDist = L.rDisc * 0.24;
        const curlLift = (0.045 + (idx % 2 === 0 ? 0.018 : -0.006)) * S;
        const microYaw = (rand() - 0.5) * 0.04;

        const armPivot = markNamedPart(makeBonePivot(def.pivotName, bodyPivot, [dx * rootDist, -L.discH * 0.06, dz * rootDist], {
            role: def.role, kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-25, 25], z: [-30, 30] }
        }));

        const pts = [
            [-dx * embedDist, 0.010 * S, -dz * embedDist],
            [dx * L.armLen * 0.22, -0.004 * S, dz * L.armLen * 0.22],
            [dx * L.armLen * 0.55 + px * microYaw * L.armLen, -0.014 * S, dz * L.armLen * 0.55 + pz * microYaw * L.armLen],
            [dx * L.armLen * 0.84 + px * microYaw * L.armLen * 1.4, curlLift * 0.45, dz * L.armLen * 0.84 + pz * microYaw * L.armLen * 1.4],
            [dx * L.armLen + px * microYaw * L.armLen * 1.6, curlLift, dz * L.armLen + pz * microYaw * L.armLen * 1.6]
        ];
        const radii = [L.rArmBase * 1.08, L.rArmBase * 0.94, L.rArmMid, L.rArmTip * 1.55, L.rArmTip];

        const armRig = makeSkinnedTube(`starfish_${def.prefix}`, pts, radii, matBody, {
            boneCount: 3, bonePrefix: def.prefix, parent: armPivot,
            tubularSeg: 12, radialSeg: 10, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
        });
        markNamedPart(armRig.mesh);

        for (const [bIdx, bone] of armRig.bones.entries()) {
            registerJoint(bone, {
                role: 'arm_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-28, 28], y: [-22, 22], z: [-28, 28] }
            });

            if (bIdx === 1 || bIdx === 2) {
                const rAtBone = bIdx === 1 ? L.rArmMid : L.rArmTip * 1.45;
                const beadScale = bIdx === 1 ? 1.05 : 0.78;
                const bead = makeMesh(`starfish_${def.prefix}_ossicle_${bIdx}`, ossicleGeo, matOssicle);
                bead.position.set(0, rAtBone * 0.58, 0);
                bead.scale.setScalar(beadScale);
                bone.add(bead);
            }

            if (bIdx === 1) {
                for (const sgn of [-1, 1]) {
                    const foot = makeMesh(`starfish_${def.prefix}_foot_${sgn > 0 ? 'l' : 'r'}`, tubeFootGeo, matBelly);
                    foot.position.set(px * sgn * L.rArmMid * 0.48, -L.rArmMid * 0.42, pz * sgn * L.rArmMid * 0.48);
                    bone.add(foot);
                }

                if (L.hasCrownSpines) {
                    for (const sgn of [-1, 1]) {
                        const sideBead = makeMesh(`starfish_${def.prefix}_rim_${sgn > 0 ? 'l' : 'r'}`, ossicleGeo, matOssicle);
                        sideBead.position.set(px * sgn * L.rArmMid * 0.66, L.rArmMid * 0.34, pz * sgn * L.rArmMid * 0.66);
                        sideBead.scale.setScalar(0.62);
                        bone.add(sideBead);
                    }
                    const pipA = makeMesh(`starfish_${def.prefix}_glow_mid`, spineGeo, matGlow, false);
                    pipA.position.set(dx * L.armLen * 0.14, L.rArmMid * 0.66, dz * L.armLen * 0.14);
                    pipA.scale.set(0.85, 1.15, 0.85);
                    bone.add(pipA);
                }
            }

            if (bIdx === 2 && L.hasCrownSpines) {
                const pipTip = makeMesh(`starfish_${def.prefix}_glow_tip`, spineGeo, matGlow, false);
                pipTip.position.set(dx * L.armLen * 0.08, L.rArmTip * 1.05, dz * L.armLen * 0.08);
                pipTip.scale.set(0.65, 0.90, 0.65);
                bone.add(pipTip);
            }
        }
    }

    ossicleGeo.dispose();
    tubeFootGeo.dispose();
    spineGeo.dispose();

    // Standard sockets & analytical collider
    addSocket('head_top', headPivot, [0, L.discH * 0.38, -L.rDisc * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, L.discH * 0.01, L.rDisc * 0.32], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_starfish_body', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            armLength: Number(L.armLen.toFixed(4)),
            discRadius: Number(L.rDisc.toFixed(4))
        }
    });
}