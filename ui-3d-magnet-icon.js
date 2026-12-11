// Asset: ui_3d_magnet_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi G2 horseshoe magnet icon with N/S brushed-steel poles,
// recessed flux channels, orbiting field arcs, and optional showcase plinth.

export const meta = {
    id: 'ui_3d_magnet_icon',
    name: '3D Horseshoe Magnet Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.68,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'orbital_icon', 'magnetic_attraction'],
    sceneTags: ['ui', 'icon', 'magnet', 'attraction', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'classic_crimson',
            options: ['classic_crimson', 'saas_cobalt', 'cyber_magenta']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: {
            type: 'number',
            group: 'proportion',
            default: 0.22,
            min: 0.16,
            max: 0.30,
            step: 0.02
        },
        fieldArcCount: {
            type: 'number',
            group: 'structure',
            default: 3,
            min: 0,
            max: 4,
            step: 1
        },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Classic Crimson Magnet',
            values: {
                colorway: 'classic_crimson',
                accentColor: '',
                extrudeDepth: 0.22,
                fieldArcCount: 3,
                hasPedestal: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Floating Minimal Icon',
            values: {
                colorway: 'saas_cobalt',
                accentColor: '',
                extrudeDepth: 0.16,
                fieldArcCount: 0,
                hasPedestal: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Supercharged Display',
            values: {
                colorway: 'classic_crimson',
                accentColor: '#FF9E2C',
                extrudeDepth: 0.30,
                fieldArcCount: 4,
                hasPedestal: true,
                nightMode: false,
                scale: 1.20
            }
        },
        night_or_state: {
            label: 'Night Flux Pulse',
            values: {
                colorway: 'cyber_magenta',
                accentColor: '#00E5FF',
                extrudeDepth: 0.24,
                fieldArcCount: 4,
                hasPedestal: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Floating Cobalt Emblem',
            values: {
                colorway: 'saas_cobalt',
                accentColor: '#3FB950',
                extrudeDepth: 0.20,
                fieldArcCount: 2,
                hasPedestal: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'ui_3d_lightning_bolt',
        'ui_3d_target_bullseye',
        'ui_3d_rocket_boost',
        'ui_3d_bell_notification'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'saas_cobalt', 'cyber_magenta'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const fieldArcCount = clampInt(options.fieldArcCount, 0, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, fieldArcCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        classic_crimson: {
            body: '#C93B4B',
            steel: '#CBD4DF',
            brass: '#D4A24C',
            plinth: '#262B35',
            glow: '#00E5FF'
        },
        saas_cobalt: {
            body: '#2F6FD6',
            steel: '#DCE4EE',
            brass: '#E0B45A',
            plinth: '#222834',
            glow: '#00E5FF'
        },
        cyber_magenta: {
            body: '#B8336A',
            steel: '#C4CFDC',
            brass: '#FF9E2C',
            plinth: '#1E222E',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rOuterVal = 0.34 * S;
    const rInnerVal = 0.16 * S;
    const legHVal = 0.22 * S;
    const poleTipHVal = 0.20 * S;
    const plinthHVal = 0.16 * S;
    const stemHVal = 0.16 * S;
    const totalMagnetHVal = rOuterVal + legHVal + poleTipHVal;
    const arcCenterYVal = hasPedestal
        ? plinthHVal + stemHVal - 0.015 * S + rOuterVal
        : rOuterVal - totalMagnetHVal * 0.5;

    const L = strictLayout({
        S,
        rOuter: rOuterVal,
        rInner: rInnerVal,
        armW: rOuterVal - rInnerVal,
        armCenterX: (rOuterVal + rInnerVal) * 0.5,
        legH: legHVal,
        poleTipH: poleTipHVal,
        magnetD: extrudeDepth * S,
        bevel: 0.022 * S,
        plinthW: 0.76 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        stemH: stemHVal,
        arcCenterY: arcCenterYVal,
        poleSplitY: arcCenterYVal + legHVal,
        poleTopY: arcCenterYVal + legHVal + poleTipHVal,
        coreY: arcCenterYVal + legHVal + poleTipHVal + 0.14 * S,
        fieldArcCount,
        hasPedestal
    });

    const matBody = makeMat('mat_magnet_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.34,
        metalness: 0.08,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.14
    });
    const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_plinth_rubber', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_flux_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matArcGlass = makeMat('mat_arc_glass', 'glass_clear', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_magnet_body) matByName.mat_magnet_body.color.set(p.body);
        if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_plinth_rubber) matByName.mat_plinth_rubber.color.set(p.plinth);
        if (matByName.mat_flux_glow) {
            matByName.mat_flux_glow.color.set(g);
            setDayEmissive(matByName.mat_flux_glow, g, 0.38);
            setNightEmissive(matByName.mat_flux_glow, g, 1.55);
        }
        if (matByName.mat_arc_glass) {
            matByName.mat_arc_glass.color.set(g);
            setDayEmissive(matByName.mat_arc_glass, g, 0.25);
            setNightEmissive(matByName.mat_arc_glass, g, 1.15);
        }
    });

    const uPoints = [];
    uPoints.push([L.rOuter, L.legH]);
    const outerSegs = 24;
    for (let i = 0; i <= outerSegs; i++) {
        const ang = -(i / outerSegs) * Math.PI;
        uPoints.push([Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter]);
    }
    uPoints.push([-L.rOuter, L.legH]);
    uPoints.push([-L.rInner, L.legH]);
    const innerSegs = 20;
    for (let i = 0; i <= innerSegs; i++) {
        const ang = -Math.PI + (i / innerSegs) * Math.PI;
        uPoints.push([Math.cos(ang) * L.rInner, Math.sin(ang) * L.rInner]);
    }
    uPoints.push([L.rInner, L.legH]);

    const magnetBodyGeo = makeBeveledExtrude(uPoints, L.magnetD, L.bevel, {
        axis: 'z',
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.16,
        creaseDeg: 42
    });
    const magnetBody = markNamedPart(makeMesh('magnet_body_u', magnetBodyGeo, matBody));
    magnetBody.position.set(0, L.arcCenterY, 0);
    animGroup.add(magnetBody);

    const poleTipGeo = makeRoundedBox(L.armW, L.poleTipH + 0.016 * S, L.magnetD, 0.028 * S, 3, roleProfile.smoothness);
    const collarGeo = makeRoundedBox(L.armW + 0.022 * S, 0.036 * S, L.magnetD + 0.022 * S, 0.010 * S, 2, roleProfile.smoothness);
    const poleCapGeo = makeRoundedBox(L.armW * 0.78, 0.022 * S, L.magnetD * 0.76, 0.008 * S, 2, roleProfile.smoothness);
    const recessGeo = makeRecessedPanel(L.armW * 0.64, L.legH * 0.74, 0.040 * S, 0.018 * S, 0.016 * S, 0.005 * S);
    const fluxStripGeo = makeRoundedBox(0.024 * S, L.legH * 0.48, 0.012 * S, 0.004 * S, 2, 2.4);
    const sideRibGeo = makeRoundedBox(0.026 * S, 0.024 * S, L.magnetD * 0.56, 0.006 * S, 2, roleProfile.smoothness);

    const drawPoleGlyph = (letter, badgeColor) => (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#141923';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = badgeColor;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6F9FC';
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(letter, w * 0.5, h * 0.53, w * 0.56);
    };

    const matDecalN = makeCanvasDecal('mat_pole_n_decal', drawPoleGlyph('N', '#FF5252'), {
        size: 256,
        clipCircle: true,
        dayEmissive: '#FF5252',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF5252',
        nightEmissiveIntensity: 0.95
    });
    const matDecalS = makeCanvasDecal('mat_pole_s_decal', drawPoleGlyph('S', '#3B9EFF'), {
        size: 256,
        clipCircle: true,
        dayEmissive: '#3B9EFF',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#3B9EFF',
        nightEmissiveIntensity: 0.95
    });

    const poleSides = [
        { tag: 'l', sx: -1, decal: matDecalN, label: 'n' },
        { tag: 'r', sx: 1, decal: matDecalS, label: 's' }
    ];
    for (const side of poleSides) {
        const px = side.sx * L.armCenterX;
        const poleTip = markNamedPart(makeMesh(`magnet_pole_tip_${side.tag}`, poleTipGeo, matSteel));
        poleTip.position.set(px, L.poleSplitY + L.poleTipH * 0.5 - 0.008 * S, 0);
        animGroup.add(poleTip);

        const collar = markNamedPart(makeMesh(`magnet_collar_${side.tag}`, collarGeo, matBrass));
        collar.position.set(px, L.poleSplitY, 0);
        animGroup.add(collar);

        const poleCap = makeMesh(`magnet_pole_cap_${side.tag}`, poleCapGeo, matBrass);
        poleCap.position.set(px, L.poleTopY + 0.004 * S, 0);
        animGroup.add(poleCap);

        const decalSize = Math.min(L.armW, L.poleTipH) * 0.62;
        mountSurfaceDecal(`magnet_decal_${side.label}_f`, poleTip, side.decal, [decalSize, decalSize], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
        mountSurfaceDecal(`magnet_decal_${side.label}_b`, poleTip, side.decal, [decalSize, decalSize], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const recessY = L.arcCenterY + L.legH * 0.44;
        const frontRecess = makeMesh(`magnet_front_recess_${side.tag}`, recessGeo, matPlinth);
        frontRecess.position.set(px, recessY, L.magnetD * 0.5 + 0.004 * S);
        const rearRecess = makeMesh(`magnet_rear_recess_${side.tag}`, recessGeo, matPlinth);
        rearRecess.rotation.y = Math.PI;
        rearRecess.position.set(px, recessY, -(L.magnetD * 0.5 + 0.004 * S));
        animGroup.add(frontRecess, rearRecess);

        const fluxF = makeMesh(`magnet_flux_strip_f_${side.tag}`, fluxStripGeo, matGlow, false);
        fluxF.position.set(px, recessY, L.magnetD * 0.5 + 0.014 * S);
        const fluxB = makeMesh(`magnet_flux_strip_b_${side.tag}`, fluxStripGeo, matGlow, false);
        fluxB.position.set(px, recessY, -(L.magnetD * 0.5 + 0.014 * S));
        animGroup.add(fluxF, fluxB);

        for (let r = 0; r < 2; r++) {
            const rib = makeMesh(`magnet_side_rib_${side.tag}_${r + 1}`, sideRibGeo, matBrass);
            rib.position.set(
                side.sx * (L.rOuter + 0.006 * S),
                L.arcCenterY + (0.06 + r * 0.08) * S,
                0
            );
            animGroup.add(rib);
        }
    }
    poleTipGeo.dispose();
    collarGeo.dispose();
    poleCapGeo.dispose();
    recessGeo.dispose();
    fluxStripGeo.dispose();
    sideRibGeo.dispose();

    const archClamp = markNamedPart(makeMesh(
        'magnet_arch_clamp',
        makeRoundedBox(0.14 * S, L.armW + 0.024 * S, L.magnetD + 0.024 * S, 0.016 * S, 2, roleProfile.smoothness),
        matBrass
    ));
    archClamp.position.set(0, L.arcCenterY - L.armCenterX, 0);
    animGroup.add(archClamp);

    const bossGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.026 * S, 0.014 * S, 2, roleProfile.smoothness);
    const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const boss = makeMesh(`magnet_arch_boss_${tagZ}`, bossGeo, matPlinth);
        boss.position.set(0, L.arcCenterY - L.armCenterX, sz * (L.magnetD * 0.5 + 0.010 * S));
        animGroup.add(boss);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`magnet_rivet_${tagZ}_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matSteel);
            rivet.position.set(
                sx * 0.14 * S,
                L.arcCenterY - L.armCenterX * 0.84,
                sz * (L.magnetD * 0.5 + 0.006 * S)
            );
            animGroup.add(rivet);
        }
    }
    bossGeo.dispose();
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
    }));
    const coreSpark = makeMesh(
        'magnet_core_spark',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))),
        matGlow,
        false
    );
    coreSpark.userData.allowFloat = true;
    const coreGimbalGeo = new THREE.TorusGeometry(0.105 * S, 0.014 * S, 8, 22);
    const coreGimbal = makeMesh('magnet_core_gimbal', coreGimbalGeo, matBrass, false);
    coreGimbal.rotation.set(0.55, 0, 0.35);
    coreGimbal.userData.allowFloat = true;
    corePivot.add(coreSpark, coreGimbal);
    coreGimbalGeo.dispose();

    if (L.fieldArcCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.poleTopY + 0.05 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));
        const beadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        for (let i = 0; i < L.fieldArcCount; i++) {
            const tierFrac = L.fieldArcCount === 1 ? 0.5 : i / (L.fieldArcCount - 1);
            const arcH = (0.14 + tierFrac * 0.16) * S;
            const zSkew = (tierFrac - 0.5) * 0.10 * S;
            const pts = [
                [-L.armCenterX * 0.88, 0.01 * S, zSkew * 0.5],
                [-L.armCenterX * 0.48, arcH, zSkew],
                [0, arcH * 1.18, 0],
                [L.armCenterX * 0.48, arcH, -zSkew],
                [L.armCenterX * 0.88, 0.01 * S, -zSkew * 0.5]
            ];
            const arcGeo = makeTaperedTube(pts, [0.008 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.008 * S], 18, 8, {
                widthHint: [0, 0, 1]
            });
            const arcMesh = makeMesh(`magnet_field_arc_${i + 1}`, arcGeo, matArcGlass, false);
            arcMesh.userData.allowFloat = true;
            ringPivot.add(arcMesh);

            const beadAng = (i / L.fieldArcCount) * Math.PI * 2 + 0.45;
            const rBeadOrbit = (L.rOuter + 0.085) * S;
            const bead = makeMesh(`magnet_orbit_bead_${i + 1}`, beadGeo, i % 2 === 0 ? matSteel : matBrass, false);
            bead.position.set(
                Math.cos(beadAng) * rBeadOrbit,
                (0.04 + (i % 2) * 0.11) * S,
                Math.sin(beadAng) * rBeadOrbit * 0.65
            );
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stem = makeMesh(
            'showcase_stem',
            makeRoundedBox(0.16 * S, L.stemH + 0.03 * S, 0.16 * S, 0.024 * S, 2, roleProfile.smoothness),
            matSteel
        );
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const cradleSeat = makeMesh(
            'showcase_cradle_seat',
            makeRoundedBox(0.24 * S, 0.044 * S, L.magnetD + 0.040 * S, 0.014 * S, 2, roleProfile.smoothness),
            matPlinth
        );
        cradleSeat.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        const stemCollar = makeMesh(
            'showcase_stem_collar',
            makeRoundedBox(0.24 * S, 0.034 * S, 0.24 * S, 0.012 * S, 2, roleProfile.smoothness),
            matBrass
        );
        stemCollar.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(stem, cradleSeat, stemCollar);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_magnet_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F4F8FC';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAGNETIC FLUX', 34, h * 0.38, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('N / S POLARITY ICON', 34, h * 0.72, w - 68);
        }, {
            width: 512,
            height: 160,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.30,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.070 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    const labelY = L.poleTopY + (L.fieldArcCount > 0 ? 0.42 : 0.28) * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_magnet_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}