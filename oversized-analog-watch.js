// Asset: oversized_analog_watch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Oversized horology display watch with 3D recessed dial, sweeping hands, exhibition caseback, and luxury plinth.
export const meta = {
    id: 'oversized_analog_watch',
    name: 'Oversized Analog Watch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'timepiece'],
    sceneTags: ['watch', 'analog', 'timepiece', 'chronograph', 'ecommerce', 'product', 'showcase', 'luxury', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_steel', options: ['heritage_steel', 'royal_gold', 'midnight_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasChronoPushers: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Steel Chrono', values: { colorway: 'heritage_steel', accentColor: '', caseThickness: 0.18, hasChronoPushers: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Minimal Diver', values: { colorway: 'midnight_ceramic', accentColor: '', caseThickness: 0.14, hasChronoPushers: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Gold', values: { colorway: 'royal_gold', accentColor: '', caseThickness: 0.24, hasChronoPushers: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Lume Edition', values: { colorway: 'midnight_ceramic', accentColor: '#00E5FF', caseThickness: 0.18, hasChronoPushers: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Dress Gold', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', caseThickness: 0.20, hasChronoPushers: false, hasPedestal: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['luxury_wireless_headphones', 'sculpted_perfume_flacon', 'minimal_smart_speaker', 'artisan_leather_sneaker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_steel', 'royal_gold', 'midnight_ceramic'], 'heritage_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.14, 0.24, 0.18);
    const hasChronoPushers = options.hasChronoPushers !== undefined ? Boolean(options.hasChronoPushers) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasChronoPushers, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        heritage_steel: {
            caseMetal: '#C4CED8',
            bezel: '#1D3456',
            dialBg: '#132238',
            strap: '#6E4326',
            plinth: '#232832',
            velvet: '#2A2F3D',
            brass: '#D4A24C',
            lume: '#38E8B0'
        },
        royal_gold: {
            caseMetal: '#D8A94E',
            bezel: '#25211E',
            dialBg: '#191614',
            strap: '#482C1B',
            plinth: '#2B231E',
            velvet: '#3A2328',
            brass: '#E5BC68',
            lume: '#FF9E2C'
        },
        midnight_ceramic: {
            caseMetal: '#3E4552',
            bezel: '#1E232B',
            dialBg: '#10141B',
            strap: '#2C323B',
            plinth: '#1D2129',
            velvet: '#222833',
            brass: '#C89B4B',
            lume: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_steel;
    const lumeHex = resolveHex(accentColor, pal.lume);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.62 * S,
        rCase: 0.34 * S,
        rDial: 0.275 * S,
        rBezelOuter: 0.348 * S,
        rBezelInner: 0.268 * S,
        rCrown: 0.052 * S,
        rPusher: 0.028 * S,
        rSubDial: 0.068 * S,
        rRotor: 0.17 * S,
        rGear: 0.072 * S,
        rLugPin: 0.016 * S,
        caseD: caseThickness * S,
        bezelH: 0.036 * S,
        strapHalfW: 0.155 * S,
        strapLoopD: 0.44 * S,
        watchY: (hasPedestal ? 0.14 * S + 0.22 * S : 0.16 * S) + 0.34 * S,
        hasChronoPushers,
        hasPedestal
    });

    const matCase = makeMat('mat_watch_case', 'metal_hardware', {
        color: pal.caseMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBezel = makeMat('mat_watch_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.30, metalness: 0.38, hdrClearcoat: 0.72
    });
    const matDialBase = makeMat('mat_watch_dial_base', 'secondary_trim', {
        color: pal.dialBg, roughness: 0.46, metalness: 0.18
    });
    const matStrap = makeMat('mat_watch_strap', 'primary_surface', {
        color: pal.strap, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_watch_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_watch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRuby = makeMat('mat_watch_ruby', 'emissive_core', {
        color: '#D6285A', roughness: 0.10, metalness: 0.14,
        emissive: '#D6285A', emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: '#D6285A', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 0.55
    });
    const matCrystal = makeMat('mat_watch_crystal', 'glass_clear', {
        color: '#E4F5FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: lumeHex, roughness: 0.16, metalness: 0.06,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_steel;
        const g = rHex(applied.accentColor, p.lume);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseMetal);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezel);
        if (matByName.mat_watch_dial_base) matByName.mat_watch_dial_base.color.set(p.dialBg);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strap);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinth);
        if (matByName.mat_watch_velvet) matByName.mat_watch_velvet.color.set(p.velvet);
        if (matByName.mat_watch_brass) matByName.mat_watch_brass.color.set(p.brass);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.24);
            setNightEmissive(matByName.mat_watch_lume, g, 1.45);
        }
    });

    const halfD = L.caseD * 0.5;
    const dialFaceZ = halfD * 0.54;
    const strapCenterZ = -L.strapLoopD * 0.52;

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('watch_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.022 * S, strapCenterZ * 0.68);
        animGroup.add(plinth);

        const velvetPad = makeMesh('watch_plinth_velvet_inlay', makeRoundedBox(L.plinthW * 0.86, 0.022 * S, L.plinthD * 0.82, 0.012 * S, 2, 2.5), matVelvet);
        velvetPad.position.set(0, L.plinthH + 0.024 * S, strapCenterZ * 0.68);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCase);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, strapCenterZ * 0.68 + sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const standCol = makeMesh('watch_stand_column', makeRoundedBox(0.14 * S, 0.28 * S, 0.12 * S, 0.024 * S, 2, 2.5), matCase);
        standCol.position.set(0, L.plinthH + 0.14 * S, strapCenterZ);
        const standCollar = makeMesh('watch_stand_collar', makeRoundedBox(0.22 * S, 0.034 * S, 0.20 * S, 0.012 * S, 2, 2.5), matBrass);
        standCollar.position.set(0, L.plinthH + 0.038 * S, strapCenterZ);
        const cushion = markNamedPart(makeMesh('watch_velvet_cushion', makeRoundedBox(L.strapHalfW * 1.88, L.rCase * 1.48, L.strapLoopD * 0.72, 0.08 * S, 3, 2.6), matVelvet));
        cushion.position.set(0, L.watchY - 0.02 * S, strapCenterZ - 0.01 * S);
        animGroup.add(standCol, standCollar, cushion);

        const plaqueHousing = markNamedPart(makeMesh('watch_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matCase));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CHRONOGRAPH', w * 0.5, h * 0.48, w - 48);
            ctx2d.fillStyle = lumeHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('AUTOMATIC · 300M', w * 0.5, h * 0.78, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: lumeHex, dayEmissiveIntensity: 0.18,
            nightEmissive: lumeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('watch_plaque_face', plaqueHousing, matPlaque, [0.285 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const caseProfile = [
        [0, -halfD],
        [L.rCase * 0.74, -halfD],
        [L.rCase * 0.88, -halfD * 0.78],
        [L.rCase * 0.98, -halfD * 0.44],
        [L.rCase, 0],
        [L.rCase * 0.99, halfD * 0.42],
        [L.rCase * 0.92, halfD * 0.54],
        [L.rDial * 0.98, halfD * 0.54],
        [0, halfD * 0.54]
    ];
    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile(caseProfile, 32, null, 38), 0.12);
    const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
    caseMesh.rotation.x = Math.PI * 0.5;
    caseMesh.position.set(0, L.watchY, 0);
    animGroup.add(caseMesh);

    const dialPlateGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rDial, -0.008 * S],
        [L.rDial, 0.008 * S],
        [0, 0.008 * S]
    ], 32, null, 45);
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matDialBase));
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, L.watchY, dialFaceZ + 0.008 * S);
    animGroup.add(dialPlate);

    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        const grad = ctx2d.createRadialGradient(cx, cy - rMax * 0.18, rMax * 0.05, cx, cy, rMax);
        grad.addColorStop(0, 'rgba(255,255,255,0.12)');
        grad.addColorStop(1, 'rgba(0,0,0,0.32)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(235,242,250,0.72)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = rMax * (isMajor ? 0.78 : 0.84);
            const r1 = rMax * 0.90;
            ctx2d.strokeStyle = isMajor ? '#FFFFFF' : 'rgba(215,225,238,0.65)';
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPENPOLY', cx, cy - rMax * 0.34, rMax * 0.95);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 17px monospace';
        ctx2d.fillText('CHRONOMETRE', cx, cy - rMax * 0.22, rMax * 0.85);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('300M / 1000FT', cx, cy + rMax * 0.44, rMax * 0.85);

        if (L.hasChronoPushers) {
            for (const sx of [-1, 1]) {
                const scx = cx + sx * rMax * 0.42;
                ctx2d.fillStyle = 'rgba(0,0,0,0.36)';
                ctx2d.beginPath();
                ctx2d.arc(scx, cy, rMax * 0.21, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.strokeStyle = pal.brass;
                ctx2d.lineWidth = 4;
                ctx2d.stroke();
                for (let t = 0; t < 12; t++) {
                    const a = (t / 12) * Math.PI * 2;
                    ctx2d.strokeStyle = '#DCE4EE';
                    ctx2d.lineWidth = 2;
                    ctx2d.beginPath();
                    ctx2d.moveTo(scx + Math.cos(a) * rMax * 0.14, cy + Math.sin(a) * rMax * 0.14);
                    ctx2d.lineTo(scx + Math.cos(a) * rMax * 0.19, cy + Math.sin(a) * rMax * 0.19);
                    ctx2d.stroke();
                }
            }
        }
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.10,
        nightEmissive: lumeHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('watch_dial_decal', dialPlate, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ringPts = (rad, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };
    const bezelGeo = makeBeveledExtrude(ringPts(L.rBezelOuter, 32), L.bezelH, 0.010 * S, {
        axis: 'z', bevelSegments: 2, holes: [ringPts(L.rBezelInner, 32).reverse()]
    });
    const bezelRing = markNamedPart(makeMesh('watch_bezel_ring', bezelGeo, matBezel));
    bezelRing.position.set(0, L.watchY, dialFaceZ + L.bezelH * 0.5 + 0.004 * S);
    animGroup.add(bezelRing);

    const pipGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rMid = (L.rBezelOuter + L.rBezelInner) * 0.5;
        const isTop = i === 0;
        const pip = makeMesh(`watch_bezel_pip_${i}`, isTop ? makeRoundedBox(0.034 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.5) : pipGeo, isTop ? matLume : matCase);
        pip.position.set(Math.sin(ang) * rMid, L.watchY + Math.cos(ang) * rMid, dialFaceZ + L.bezelH + 0.007 * S);
        pip.rotation.z = -ang;
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const idxGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rIdx = L.rDial * 0.77;
        const isCardinal = i % 3 === 0;
        const marker = makeMesh(`watch_hour_index_${i}`, isCardinal ? makeRoundedBox(0.026 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.4) : idxGeo, isCardinal ? matLume : matBrass);
        marker.position.set(Math.sin(ang) * rIdx, L.watchY + Math.cos(ang) * rIdx, dialFaceZ + 0.022 * S);
        marker.rotation.z = -ang;
        animGroup.add(marker);
    }
    idxGeo.dispose();

    const hourPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.watchY, dialFaceZ + 0.025 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0.0014, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, Math.PI * 0.34] });
    const hourBlade = makeMesh('watch_hand_hour', makeRoundedBox(0.028 * S, L.rDial * 0.56, 0.008 * S, 0.003 * S, 2, 2.5), matCase);
    hourBlade.position.set(0, L.rDial * 0.22, 0);
    const hourLume = makeMesh('watch_hand_hour_lume', makeRoundedBox(0.012 * S, L.rDial * 0.32, 0.006 * S, 0.002 * S, 2, 2.4), matLume);
    hourLume.position.set(0, L.rDial * 0.27, 0.005 * S);
    hourOffset.add(hourBlade, hourLume);

    const minPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.watchY, dialFaceZ + 0.034 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0.0167, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const minOffset = makeOffsetGroup(minPivot, 'minute_hand_offset', { rot: [0, 0, -Math.PI * 0.33] });
    const minBlade = makeMesh('watch_hand_minute', makeRoundedBox(0.022 * S, L.rDial * 0.78, 0.008 * S, 0.003 * S, 2, 2.5), matCase);
    minBlade.position.set(0, L.rDial * 0.32, 0);
    const minLume = makeMesh('watch_hand_minute_lume', makeRoundedBox(0.010 * S, L.rDial * 0.46, 0.006 * S, 0.002 * S, 2, 2.4), matLume);
    minLume.position.set(0, L.rDial * 0.38, 0.005 * S);
    minOffset.add(minBlade, minLume);

    const secPivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.watchY, dialFaceZ + 0.043 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 1.0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secOffset = makeOffsetGroup(secPivot, 'second_hand_offset', { rot: [0, 0, Math.PI * 0.78] });
    const secNeedle = makeMesh('watch_hand_second', makeRoundedBox(0.010 * S, L.rDial * 0.88, 0.006 * S, 0.002 * S, 2, 2.4), matLume);
    secNeedle.position.set(0, L.rDial * 0.28, 0);
    const pinionCap = makeMesh('watch_hand_pinion', makeLatheProfile([[0, -0.012 * S], [0.026 * S, -0.012 * S], [0.024 * S, 0.010 * S], [0, 0.014 * S]], 16), matBrass);
    pinionCap.rotation.x = Math.PI * 0.5;
    secOffset.add(secNeedle, pinionCap);

    const crystalProfile = [
        [0, 0.032 * S],
        [L.rBezelInner * 0.45, 0.029 * S],
        [L.rBezelInner * 0.82, 0.018 * S],
        [L.rBezelInner * 0.99, 0.002 * S],
        [L.rBezelInner * 0.99, -0.006 * S],
        [0, 0.016 * S]
    ];
    const crystalMesh = markNamedPart(makeMesh('watch_sapphire_crystal', makeLatheProfile(crystalProfile, 28, null, 55), matCrystal, false));
    crystalMesh.rotation.x = Math.PI * 0.5;
    crystalMesh.position.set(0, L.watchY, dialFaceZ + L.bezelH + 0.010 * S);
    animGroup.add(crystalMesh);

    const crownStem = makeMesh('watch_crown_stem', makeLatheProfile([[0, -0.03 * S], [0.024 * S, -0.03 * S], [0.024 * S, 0.035 * S], [0, 0.035 * S]], 14), matCase);
    crownStem.rotation.z = -Math.PI * 0.5;
    crownStem.position.set(L.rCase + 0.010 * S, L.watchY, 0);
    const crownHead = markNamedPart(makeMesh('watch_winding_crown', makeBeveledExtrude(makeCogPoints(16, L.rCrown, L.rCrown * 0.88, 0.45), 0.056 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }), matBrass));
    crownHead.position.set(L.rCase + 0.056 * S, L.watchY, 0);
    animGroup.add(crownStem, crownHead);

    if (L.hasChronoPushers) {
        for (const sy of [-1, 1]) {
            const ang = sy * (Math.PI / 6);
            const px = Math.cos(ang) * (L.rCase + 0.034 * S);
            const py = L.watchY + Math.sin(ang) * (L.rCase + 0.034 * S);
            const pusher = makeMesh(`watch_chrono_pusher_${sy > 0 ? 'top' : 'bot'}`, makeLatheProfile([
                [0, -0.045 * S], [L.rPusher * 0.65, -0.045 * S], [L.rPusher * 0.65, 0.008 * S],
                [L.rPusher, 0.012 * S], [L.rPusher, 0.032 * S], [L.rPusher * 0.82, 0.038 * S], [0, 0.038 * S]
            ], 16), matCase);
            pusher.rotation.z = ang - Math.PI * 0.5;
            pusher.position.set(px, py, 0);
            animGroup.add(pusher);

            const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.055 * S, 0.046 * S, L.caseD * 0.56, 0.012 * S, 2, 2.5), matCase);
            guard.position.set(L.rCase + 0.014 * S, L.watchY + sy * 0.068 * S, 0);
            animGroup.add(guard);

            const subRing = makeMesh(`watch_subdial_ring_${sy > 0 ? 'r' : 'l'}`, new THREE.TorusGeometry(L.rSubDial, 0.007 * S, 8, 20), matBrass);
            subRing.position.set(sy * L.rDial * 0.40, L.watchY, dialFaceZ + 0.022 * S);
            const subHand = makeMesh(`watch_subdial_hand_${sy > 0 ? 'r' : 'l'}`, makeRoundedBox(0.008 * S, L.rSubDial * 0.72, 0.005 * S, 0.002 * S, 2, 2.4), matLume);
            subHand.position.set(sy * L.rDial * 0.40, L.watchY + L.rSubDial * 0.16, dialFaceZ + 0.024 * S);
            subHand.rotation.z = sy * 0.55;
            animGroup.add(subRing, subHand);
        }
    }

    const lugX = L.strapHalfW + 0.036 * S;
    for (const sy of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sy > 0 ? 'top' : 'bot'}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.17 * S, L.caseD * 0.70, 0.018 * S, 2, 2.5), matCase);
            lug.position.set(sx * lugX, L.watchY + sy * (L.rCase * 0.90), -0.014 * S);
            lug.rotation.x = sy * 0.24;
            animGroup.add(lug);
        }
        const pinY = L.watchY + sy * (L.rCase * 1.06);
        makeStrutBetween(`watch_springbar_${sy > 0 ? 'top' : 'bot'}`, [-lugX, pinY, -0.034 * S], [lugX, pinY, -0.034 * S], L.rLugPin, matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    }

    const strapBackZ = -L.strapLoopD;
    const strapTopY = L.watchY + L.rCase * 1.04;
    const strapBotY = L.watchY - L.rCase * 1.04;
    const upperStrapPts = [
        [0, strapTopY - 0.02 * S, -0.028 * S],
        [0, strapTopY + 0.04 * S, -0.14 * S],
        [0, L.watchY + L.rCase * 0.78, strapBackZ * 0.78],
        [0, L.watchY + L.rCase * 0.12, strapBackZ],
        [0, L.watchY - L.rCase * 0.22, strapBackZ * 0.98]
    ];
    const lowerStrapPts = [
        [0, strapBotY + 0.02 * S, -0.028 * S],
        [0, strapBotY - 0.04 * S, -0.14 * S],
        [0, L.watchY - L.rCase * 0.80, strapBackZ * 0.78],
        [0, L.watchY - L.rCase * 0.26, strapBackZ * 0.98]
    ];
    const upperStrap = markNamedPart(makeMesh('watch_strap_upper', makeTaperedTube(upperStrapPts, L.strapHalfW, 20, 12, { profile: 'strap', aspect: 0.18, widthHint: [1, 0, 0] }), matStrap));
    const lowerStrap = markNamedPart(makeMesh('watch_strap_lower', makeTaperedTube(lowerStrapPts, L.strapHalfW * 0.96, 18, 12, { profile: 'strap', aspect: 0.18, widthHint: [1, 0, 0] }), matStrap));
    animGroup.add(upperStrap, lowerStrap);

    const claspY = L.watchY - L.rCase * 0.24;
    const claspFrame = markNamedPart(makeMesh('watch_clasp_buckle', makeRoundedBox(L.strapHalfW * 2.18, 0.14 * S, 0.056 * S, 0.014 * S, 2, 2.5), matCase));
    claspFrame.position.set(0, claspY, strapBackZ - 0.008 * S);
    const claspTongue = makeMesh('watch_clasp_tongue', makeRoundedBox(0.036 * S, 0.11 * S, 0.020 * S, 0.006 * S, 2, 2.4), matBrass);
    claspTongue.position.set(0, claspY, strapBackZ - 0.034 * S);
    const keeperTop = makeMesh('watch_strap_keeper_top', makeRoundedBox(L.strapHalfW * 2.16, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.4), matStrap);
    keeperTop.position.set(0, claspY + 0.13 * S, strapBackZ + 0.002 * S);
    const keeperBot = makeMesh('watch_strap_keeper_bot', makeRoundedBox(L.strapHalfW * 2.14, 0.048 * S, 0.066 * S, 0.012 * S, 2, 2.4), matStrap);
    keeperBot.position.set(0, claspY - 0.13 * S, strapBackZ + 0.010 * S);
    animGroup.add(claspFrame, claspTongue, keeperTop, keeperBot);

    const backRing = markNamedPart(makeMesh('watch_caseback_ring', makeBeveledExtrude(ringPts(L.rCase * 0.78, 28), 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2, holes: [ringPts(L.rCase * 0.56, 28).reverse()] }), matCase));
    backRing.position.set(0, L.watchY, -halfD - 0.008 * S);
    const backGear = makeMesh('watch_movement_gear', makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), matBrass);
    backGear.position.set(-0.045 * S, L.watchY + 0.035 * S, -halfD - 0.006 * S);
    const backRotor = makeMesh('watch_movement_rotor', makeRoundedBox(L.rRotor * 1.45, L.rRotor * 0.62, 0.014 * S, 0.008 * S, 2, 2.5), matBrass);
    backRotor.position.set(0.02 * S, L.watchY - 0.048 * S, -halfD - 0.014 * S);
    backRotor.rotation.z = -0.35;
    const backRuby = makeMesh('watch_movement_ruby', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.016 * S, 12), matRuby);
    backRuby.rotation.x = Math.PI * 0.5;
    backRuby.position.set(0, L.watchY, -halfD - 0.014 * S);
    animGroup.add(backRing, backGear, backRotor, backRuby);

    const screwGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rScrew = L.rCase * 0.67;
        const screw = makeMesh(`watch_caseback_screw_${i}`, screwGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(Math.cos(ang) * rScrew, L.watchY + Math.sin(ang) * rScrew, -halfD - 0.016 * S);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.watchY + L.rCase + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_watch_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}