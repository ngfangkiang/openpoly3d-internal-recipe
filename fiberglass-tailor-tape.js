// Asset: fiberglass_tailor_tape | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Coiled fiberglass tailor measuring tape with brass ferrules, dual-sided cm/inch graduations, snap keeper strap & optional studio plinth.
export const meta = {
    id: 'fiberglass_tailor_tape',
    name: 'Fiberglass Tailor Tape',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.64, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'measuring_tool', 'tailor_craft'],
    sceneTags: ['tailor', 'tape', 'fiberglass', 'sewing', 'measuring', 'craft', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atelier_yellow', options: ['atelier_yellow', 'ivory_linen', 'mint_pastel', 'rose_couture'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tapeWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasKeeperStrap: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Atelier Yellow Showcase', values: { colorway: 'atelier_yellow', accentColor: '', tapeWidth: 0.16, hasKeeperStrap: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Loose Mint Tape Roll', values: { colorway: 'mint_pastel', accentColor: '', tapeWidth: 0.12, hasKeeperStrap: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Couture Ivory', values: { colorway: 'ivory_linen', accentColor: '', tapeWidth: 0.22, hasKeeperStrap: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Studio Display', values: { colorway: 'atelier_yellow', accentColor: '#FF9E2C', tapeWidth: 0.18, hasKeeperStrap: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Couturier Standalone', values: { colorway: 'rose_couture', accentColor: '#FF3B6B', tapeWidth: 0.16, hasKeeperStrap: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tailor_brass_shears', 'wooden_thread_spool', 'velvet_pincushion_dome', 'retractable_pocket_tape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_yellow', 'ivory_linen', 'mint_pastel', 'rose_couture'], 'atelier_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tapeWidth = clamp(options.tapeWidth, 0.12, 0.22, 0.16);
    const hasKeeperStrap = options.hasKeeperStrap !== undefined ? Boolean(options.hasKeeperStrap) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tapeWidth, hasKeeperStrap, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        atelier_yellow: { tape: '#F2C94C', ink: '#1E2229', accentInk: '#C93B4B', brass: '#D4A24C', leather: '#6E4726', plinth: '#3B2B22', velvet: '#263442', glow: '#FF9E2C' },
        ivory_linen: { tape: '#F5EFE2', ink: '#23272F', accentInk: '#2F6FD6', brass: '#C9973E', leather: '#5A3A22', plinth: '#2F2824', velvet: '#3A2834', glow: '#FF9E2C' },
        mint_pastel: { tape: '#A7DFCE', ink: '#1F2A2E', accentInk: '#2F6FD6', brass: '#C8CFD8', leather: '#4B5A68', plinth: '#2A323B', velvet: '#1F2C33', glow: '#00E5FF' },
        rose_couture: { tape: '#F2B8C6', ink: '#2A1E24', accentInk: '#B83254', brass: '#D8A85A', leather: '#5E3440', plinth: '#33242A', velvet: '#2A2029', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        tapeH: tapeWidth * S,
        tapeThick: 0.012 * S,
        coilPitch: 0.025 * S,
        coilTurns: 3.0,
        rInner: 0.084 * S,
        rOuter: (0.084 + 3.0 * 0.025) * S,
        coilX: -0.17 * S,
        coilZ: -0.02 * S,
        tailLen: 0.49 * S,
        tailWaveAmp: 0.016 * S,
        plinthW: 1.04 * S,
        plinthH: 0.115 * S,
        plinthD: 0.62 * S,
        trayH: 0.028 * S,
        tapeBaseY: hasPedestal ? (0.115 + 0.018) * S : 0,
        tapeCenterY: (hasPedestal ? (0.115 + 0.018) * S : 0) + tapeWidth * S * 0.5,
        rCore: 0.075 * S,
        ferruleLen: 0.056 * S,
        ferruleThick: 0.020 * S,
        rEyelet: 0.015 * S,
        rRivet: 0.0085 * S,
        rSnap: 0.028 * S
    });

    const matTape = makeMat('mat_tape_fiberglass', 'primary_surface', {
        color: pal.tape, roughness: 0.44, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_keeper_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.plinth, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_velvet_tray', 'secondary_trim', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matChalk = makeMat('mat_tailor_chalk', 'stone_mineral', {
        color: '#F4F1EA', roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matGlow = makeMat('mat_studio_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tape_fiberglass) matByName.mat_tape_fiberglass.color.set(p.tape);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_keeper_leather) matByName.mat_keeper_leather.color.set(p.leather);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_velvet_tray) matByName.mat_velvet_tray.color.set(p.velvet);
        if (matByName.mat_studio_accent) {
            matByName.mat_studio_accent.color.set(g);
            setDayEmissive(matByName.mat_studio_accent, g, 0.25);
            setNightEmissive(matByName.mat_studio_accent, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'tailor_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`tailor_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.42), 0.011 * S, sz * (L.plinthD * 0.39));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const tray = markNamedPart(makeMesh(
            'tailor_plinth_tray',
            makeRecessedPanel(L.plinthW * 0.90, L.trayH, L.plinthD * 0.86, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
            matPlinth
        ));
        tray.position.set(0, L.plinthH + L.trayH * 0.5 - 0.008 * S, 0);
        animGroup.add(tray);

        const velvetPad = makeMesh(
            'tailor_velvet_pad',
            makeRoundedBox(L.plinthW * 0.82, 0.012 * S, L.plinthD * 0.76, 0.004 * S, 2, 2.3),
            matVelvet
        );
        velvetPad.position.set(0, L.tapeBaseY - 0.005 * S, 0);
        animGroup.add(velvetPad);

        const cornerRivGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`tailor_plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRivGeo, matBrass);
                riv.position.set(sx * (L.plinthW * 0.45), L.plinthH + 0.014 * S, sz * (L.plinthD * 0.42));
                animGroup.add(riv);
            }
        }
        cornerRivGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'tailor_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_tailor_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5EFE2';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('150 CM · FIBERGLASS', w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('60 INCH  |  ATELIER GRADE', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('tailor_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledStrip = makeMesh(
            'tailor_plinth_led_strip',
            makeRoundedBox(0.32 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        mountOnBounds(ledStrip, plinth, '+z', 0.006 * S, [0, -0.042 * S, 0], animGroup);

        const rearBadge = makeMesh(
            'tailor_rear_badge',
            makeRoundedBox(0.24 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness),
            matBrass
        );
        mountOnBounds(rearBadge, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const chalkPts = [[-0.062 * S, -0.048 * S], [0.062 * S, -0.048 * S], [0.0, 0.064 * S]];
        const chalkMesh = markNamedPart(makeMesh(
            'tailor_chalk_wedge',
            makeBeveledExtrude(chalkPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }),
            matChalk
        ));
        chalkMesh.position.set(0.26 * S, L.tapeBaseY + 0.011 * S, -0.11 * S);
        chalkMesh.rotation.y = 0.42;
        animGroup.add(chalkMesh);
    }

    const ribbonProfile = [
        [-1.0, -0.78], [-0.88, -1.0], [0.88, -1.0], [1.0, -0.78],
        [1.0, 0.78], [0.88, 1.0], [-0.88, 1.0], [-1.0, 0.78]
    ];
    const ribbonStations = [
        { t: 0.0, profile: ribbonProfile, scaleX: L.tapeH * 0.5, scaleY: L.tapeThick * 0.5 },
        { t: 1.0, profile: ribbonProfile, scaleX: L.tapeH * 0.5, scaleY: L.tapeThick * 0.5 }
    ];

    const coilPoints = [];
    const coilSegs = lodSeg(84, 48);
    const totalAngle = L.coilTurns * Math.PI * 2;
    for (let i = 0; i <= coilSegs; i++) {
        const u = i / coilSegs;
        const theta = Math.PI * 0.5 - u * totalAngle;
        const r = L.rInner + u * (L.rOuter - L.rInner);
        coilPoints.push([L.coilX + r * Math.cos(theta), L.tapeCenterY, L.coilZ + r * Math.sin(theta)]);
    }
    const coilGeo = makeLoftSurface(coilPoints, ribbonStations, {
        tubularSeg: coilSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const coilMesh = markNamedPart(makeMesh('tailor_tape_coil_ribbon', coilGeo, matTape));
    animGroup.add(coilMesh);

    const tailPoints = [];
    const tailSegs = lodSeg(24, 14);
    const tailStartX = L.coilX - 0.012 * S;
    const tailBaseZ = L.coilZ + L.rOuter;
    for (let i = 0; i <= tailSegs; i++) {
        const t = i / tailSegs;
        const x = tailStartX + t * (L.tailLen + 0.012 * S);
        const z = tailBaseZ + L.tailWaveAmp * Math.sin(t * Math.PI * 1.15);
        tailPoints.push([x, L.tapeCenterY, z]);
    }
    const tailGeo = makeLoftSurface(tailPoints, ribbonStations, {
        tubularSeg: tailSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const tailMesh = markNamedPart(makeMesh('tailor_tape_unrolled_tail', tailGeo, matTape));
    animGroup.add(tailMesh);

    const drawRulerScale = (ctx2d, w, h, isMetric) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.ink;
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 4;
        ctx2d.fillRect(0, 0, w, 6);
        ctx2d.fillRect(0, h - 6, w, 6);
        const majorCount = isMetric ? 8 : 5;
        const subPerMajor = isMetric ? 5 : 4;
        const totalTicks = majorCount * subPerMajor;
        const padX = 24;
        const spanW = w - padX * 2;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i <= totalTicks; i++) {
            const x = padX + (i / totalTicks) * spanW;
            const isMajor = i % subPerMajor === 0;
            const tickH = isMajor ? h * 0.30 : h * 0.16;
            ctx2d.fillStyle = (isMajor && i % (subPerMajor * 2) === 0) ? pal.accentInk : pal.ink;
            ctx2d.fillRect(x - (isMajor ? 2.5 : 1.5), 6, isMajor ? 5 : 3, tickH);
            ctx2d.fillRect(x - (isMajor ? 2.5 : 1.5), h - 6 - tickH, isMajor ? 5 : 3, tickH);
            if (isMajor) {
                const labelVal = isMetric ? String(i / subPerMajor + 1) : String(i / subPerMajor + 1) + '"';
                ctx2d.fillText(labelVal, x, h * 0.52, spanW / majorCount);
            }
        }
        ctx2d.fillStyle = pal.accentInk;
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText(isMetric ? 'CM' : 'IN', padX + 18, h * 0.52, 44);
    };

    const matRulerFront = makeCanvasDecal('mat_tailor_ruler_cm', (ctx2d, w, h) => drawRulerScale(ctx2d, w, h, true), {
        width: 512, height: 128, roughness: 0.42, alphaTest: 0.35, transparent: true
    });
    const matRulerBack = makeCanvasDecal('mat_tailor_ruler_in', (ctx2d, w, h) => drawRulerScale(ctx2d, w, h, false), {
        width: 512, height: 128, roughness: 0.42, alphaTest: 0.35, transparent: true
    });
    mountSurfaceDecal('tailor_ruler_decal_front', tailMesh, matRulerFront, [L.tailLen * 0.84, L.tapeH * 0.88], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('tailor_ruler_decal_back', tailMesh, matRulerBack, [L.tailLen * 0.84, L.tapeH * 0.88], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const tailEnd = tailPoints[tailPoints.length - 1];
    const tailPrev = tailPoints[tailPoints.length - 2];
    const endYaw = -Math.atan2(tailEnd[2] - tailPrev[2], tailEnd[0] - tailPrev[0]);

    const ferruleGroup = markNamedPart(mountPivotAtLocal('ferrule_tip_pivot', animGroup, [tailEnd[0], tailEnd[1], tailEnd[2]], {
        role: 'tip_anchor', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    }));
    const ferruleBody = makeMesh(
        'tailor_front_ferrule',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ferruleLen, L.tapeH + 0.008 * S, L.ferruleThick, 0.004 * S, 2, 2.5)),
        matBrass
    );
    ferruleBody.rotation.y = endYaw;
    ferruleBody.position.set(Math.cos(endYaw) * L.ferruleLen * 0.35, 0, -Math.sin(endYaw) * L.ferruleLen * 0.35);
    ferruleGroup.add(ferruleBody);

    const ferruleCollar = makeMesh(
        'tailor_front_ferrule_lip',
        makeRoundedBox(0.012 * S, L.tapeH + 0.012 * S, L.ferruleThick + 0.005 * S, 0.003 * S, 2, 2.5),
        matBrass
    );
    ferruleCollar.rotation.y = endYaw;
    ferruleCollar.position.set(Math.cos(endYaw) * 0.004 * S, 0, -Math.sin(endYaw) * 0.004 * S);
    ferruleGroup.add(ferruleCollar);

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0048 * S, 8, 16);
    const eyeletMesh = makeMesh('tailor_front_eyelet', eyeletGeo, matBrass);
    eyeletMesh.rotation.y = endYaw;
    eyeletMesh.position.set(Math.cos(endYaw) * (L.ferruleLen * 0.85), 0, -Math.sin(endYaw) * (L.ferruleLen * 0.85));
    ferruleGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`tailor_front_rivet_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            const lx = L.ferruleLen * 0.32;
            const lz = sz * (L.ferruleThick * 0.5 + 0.001 * S);
            riv.position.set(
                lx * Math.cos(endYaw) + lz * Math.sin(endYaw),
                sy * (L.tapeH * 0.28),
                -lx * Math.sin(endYaw) + lz * Math.cos(endYaw)
            );
            ferruleGroup.add(riv);
        }
    }

    const innerStart = coilPoints[0];
    const innerFerrule = makeMesh(
        'tailor_inner_ferrule',
        makeRoundedBox(0.036 * S, L.tapeH + 0.006 * S, L.ferruleThick * 0.88, 0.004 * S, 2, 2.5),
        matBrass
    );
    innerFerrule.position.set(innerStart[0] - 0.012 * S, L.tapeCenterY, innerStart[2]);
    animGroup.add(innerFerrule);

    const innerRiv = makeMesh('tailor_inner_rivet', rivetGeo, matBrass);
    innerRiv.position.set(innerStart[0] - 0.012 * S, L.tapeCenterY, innerStart[2] + L.ferruleThick * 0.45);
    animGroup.add(innerRiv);
    rivetGeo.dispose();

    const clipIdx = Math.floor(tailSegs * 0.46);
    const clipPt = tailPoints[clipIdx];
    const clipNext = tailPoints[clipIdx + 1];
    const clipYaw = -Math.atan2(clipNext[2] - clipPt[2], clipNext[0] - clipPt[0]);
    const clipBody = markNamedPart(makeMesh(
        'tailor_guide_clip_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, L.tapeThick + 0.024 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    clipBody.position.set(clipPt[0], L.tapeCenterY + L.tapeH * 0.5 + 0.004 * S, clipPt[2]);
    clipBody.rotation.y = clipYaw;
    animGroup.add(clipBody);

    for (const sz of [-1, 1]) {
        const jaw = makeMesh(
            `tailor_guide_clip_jaw_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(0.036 * S, L.tapeH * 0.46, 0.009 * S, 0.003 * S, 2, 2.4),
            matBrass
        );
        const lz = sz * (L.tapeThick * 0.5 + 0.006 * S);
        jaw.position.set(
            clipPt[0] + lz * Math.sin(clipYaw),
            L.tapeCenterY + L.tapeH * 0.30,
            clipPt[2] + lz * Math.cos(clipYaw)
        );
        jaw.rotation.y = clipYaw;
        animGroup.add(jaw);
    }

    const clipGem = makeMesh(
        'tailor_guide_clip_gem',
        makeLatheProfile([[0, -0.006 * S], [0.013 * S, -0.002 * S], [0.011 * S, 0.008 * S], [0, 0.012 * S]], 12),
        matGlow,
        false
    );
    clipGem.position.set(clipPt[0], L.tapeCenterY + L.tapeH * 0.5 + 0.016 * S, clipPt[2]);
    animGroup.add(clipGem);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.coilX, L.tapeCenterY, L.coilZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spoolProfile = [
        [0, -L.tapeH * 0.48],
        [L.rCore * 0.94, -L.tapeH * 0.48],
        [L.rCore * 0.94, -L.tapeH * 0.36],
        [L.rCore * 0.72, -L.tapeH * 0.28],
        [L.rCore * 0.72, L.tapeH * 0.28],
        [L.rCore * 0.94, L.tapeH * 0.36],
        [L.rCore * 0.94, L.tapeH * 0.48],
        [0, L.tapeH * 0.48]
    ];
    const coreSpool = makeMesh('tailor_core_spool', makeLatheProfile(spoolProfile, lodSeg(24, 16)), matPlinth);
    corePivot.add(coreSpool);

    const flangeGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCore * 1.04, -0.008 * S], [L.rCore * 1.06, 0], [L.rCore * 1.02, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(24, 16));
    const flangeTop = makeMesh('tailor_core_flange_top', flangeGeo, matBrass);
    flangeTop.position.set(0, L.tapeH * 0.47, 0);
    const flangeBot = makeMesh('tailor_core_flange_bot', flangeGeo, matBrass);
    flangeBot.position.set(0, -L.tapeH * 0.47, 0);
    corePivot.add(flangeTop, flangeBot);
    flangeGeo.dispose();

    const medallionCap = makeMesh(
        'tailor_core_medallion',
        makeLatheProfile([
            [0, 0], [L.rCore * 0.84, 0], [L.rCore * 0.86, 0.012 * S], [L.rCore * 0.80, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(24, 16)),
        matBrass
    );
    medallionCap.position.set(0, L.tapeH * 0.50, 0);
    corePivot.add(medallionCap);

    const knurlRingGeo = new THREE.TorusGeometry(L.rCore * 0.88, 0.007 * S, 8, 24);
    const knurlRing = makeMesh('tailor_core_knurl_ring', knurlRingGeo, matBrass);
    knurlRing.rotation.x = Math.PI * 0.5;
    knurlRing.position.set(0, L.tapeH * 0.51, 0);
    corePivot.add(knurlRing);
    knurlRingGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_tailor_medallion_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.tape;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('150', cx, cy - 22, w * 0.56);
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CM · 60 IN', cx, cy + 32, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });
    const medallionDiam = L.rCore * 1.48;
    mountSurfaceDecal('tailor_core_medallion_decal', medallionCap, matMedallion, [medallionDiam, medallionDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    if (hasKeeperStrap) {
        const strapAng = Math.PI * 1.08;
        const cosA = Math.cos(strapAng);
        const sinA = Math.sin(strapAng);
        const rInStrap = L.rInner - 0.008 * S;
        const rOutStrap = L.rOuter + 0.015 * S;
        const yBotStrap = L.tapeCenterY - L.tapeH * 0.5 - 0.006 * S;
        const yTopStrap = L.tapeCenterY + L.tapeH * 0.5 + 0.014 * S;
        const strapPts = [
            [L.coilX + rInStrap * cosA, yBotStrap + 0.012 * S, L.coilZ + rInStrap * sinA],
            [L.coilX + rInStrap * cosA, yTopStrap, L.coilZ + rInStrap * sinA],
            [L.coilX + ((rInStrap + rOutStrap) * 0.5) * cosA, yTopStrap + 0.006 * S, L.coilZ + ((rInStrap + rOutStrap) * 0.5) * sinA],
            [L.coilX + rOutStrap * cosA, yTopStrap, L.coilZ + rOutStrap * sinA],
            [L.coilX + (rOutStrap + 0.006 * S) * cosA, L.tapeCenterY, L.coilZ + (rOutStrap + 0.006 * S) * sinA],
            [L.coilX + rOutStrap * cosA, yBotStrap + 0.010 * S, L.coilZ + rOutStrap * sinA]
        ];
        const keeperBand = markNamedPart(makeMesh(
            'tailor_keeper_band',
            makeTaperedTube(strapPts, 0.011 * S, {
                tubularSeg: 28, radialSeg: 8, profile: 'strap', aspect: 3.4,
                widthHint: [-sinA, 0, cosA], capEnds: true
            }),
            matLeather
        ));
        animGroup.add(keeperBand);

        const snapX = L.coilX + (rOutStrap + 0.014 * S) * cosA;
        const snapZ = L.coilZ + (rOutStrap + 0.014 * S) * sinA;
        const snapCap = markNamedPart(makeMesh(
            'tailor_keeper_snap_cap',
            makeLatheProfile([
                [0, -0.006 * S], [L.rSnap, -0.006 * S], [L.rSnap * 1.04, 0.004 * S], [L.rSnap * 0.78, 0.014 * S], [0, 0.016 * S]
            ], 16),
            matBrass
        ));
        snapCap.position.set(snapX, L.tapeCenterY, snapZ);
        snapCap.rotation.z = Math.PI * 0.5;
        snapCap.rotation.y = -strapAng;
        animGroup.add(snapCap);

        const snapTab = makeMesh(
            'tailor_keeper_tab',
            makeRoundedBox(0.016 * S, 0.056 * S, 0.064 * S, 0.005 * S, 2, 2.3),
            matLeather
        );
        snapTab.position.set(
            L.coilX + (rOutStrap + 0.005 * S) * cosA,
            L.tapeCenterY - 0.044 * S,
            L.coilZ + (rOutStrap + 0.005 * S) * sinA
        );
        snapTab.rotation.y = -strapAng;
        animGroup.add(snapTab);
    }

    addSocket('label_anchor', animGroup, [0, L.tapeCenterY + L.tapeH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tailor_tape_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}